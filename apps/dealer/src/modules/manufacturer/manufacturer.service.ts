import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import {
  DealerRequestRepository,
  ManufacturerRepository,
  SubscriptionRepository,
} from '@shareable/database/repository';
import { SubscriptionDealerEntity } from '@shareable/database/entities';
import { ManufacturerResDto } from './dto/res';
import { Logger } from '@shareable/logger';
import { SubscriptionPermissions } from '@shareable/interface';
import { DealerStatusEnum } from '@shareable/enum';
import { CreateDealerRequestDto } from './dto/req';

@Injectable()
export class ManufacturerService {
  constructor(
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly dealerRequestRepository: DealerRequestRepository,
    private readonly subscriptionRepository: SubscriptionRepository,
  ) {}

  async findAll(dealerCode: string): Promise<ManufacturerResDto[]> {
    try {
      const emptyPermissions = (): SubscriptionPermissions => ({
        orderEntryAccess: false,
        orderReportAccess: false,
        outstandingReportAccess: false,
        ledgerReportAccess: false,
        complaintManagementAccess: false,
        chatbotAccess: false,
      });

      const now = new Date();

      /* Run all 3 reads in parallel and pull only the columns we actually
       * use. Trimming the SELECT list dramatically reduces row size
       * (manufacturer/subscription tables have many wide columns we don't
       * need here, e.g. password, OTP, JSON blobs, etc.).
       *
       * 1. Active manufacturers (only fields used in the response)
       * 2. Dealer requests for this dealer (status + permissions only)
       * 3. Real-time valid subscriptions for this dealer:
       *    - subscription is active and not expired
       *    - dealer is listed in subscription.dealerCodes
       *    - dealer is active in SUBS_DLR for that subscription
       */
      const [manufacturers, dealerRequests, activeSubscriptions] =
        await Promise.all([
          this.manufacturerRepository
            .createQueryBuilder('m')
            .select([
              'm.manufacturerCode',
              'm.manufacturerName',
              'm.gstNumber',
              'm.address',
            ])
            .where('m.isActive = :isActive', { isActive: true })
            .getMany(),
          this.dealerRequestRepository
            .createQueryBuilder('dr')
            .select(['dr.manufacturerCode', 'dr.status', 'dr.permissions'])
            .where('dr.dealerCode = :dealerCode', { dealerCode })
            .getMany(),
          this.subscriptionRepository
            .createQueryBuilder('subscription')
            .select([
              'subscription.manufacturerCode',
              'subscription.subscriptionPermissions',
            ])
            .innerJoin(
              SubscriptionDealerEntity,
              'subsDealer',
              'subsDealer.subscriptionCode = subscription.subscriptionCode ' +
                'AND subsDealer.manufacturerCode = subscription.manufacturerCode ' +
                'AND subsDealer.dealerCode = :dealerCode ' +
                'AND subsDealer.isActiveInSubscription = true',
              { dealerCode },
            )
            .where('subscription.isActive = :isActive', { isActive: true })
            .andWhere('subscription.endDate >= :now', { now })
            .andWhere('FIND_IN_SET(:dealerCode, subscription.dealerCodes)', {
              dealerCode,
            })
            .getMany(),
        ]);

      // Index dealer requests by manufacturerCode for O(1) lookup.
      const requestByManufacturer = new Map(
        dealerRequests.map((r) => [r.manufacturerCode, r]),
      );

      // Build the per-manufacturer subscription permission union in a
      // single pass (group + OR-fold combined). For each manufacturer we
      // store the running union directly, so the per-manufacturer loop
      // below does not have to iterate subscriptions again.
      const subscriptionUnionByManufacturer = new Map<
        string,
        SubscriptionPermissions
      >();
      for (const sub of activeSubscriptions) {
        const perms = sub.subscriptionPermissions;
        if (!perms) continue;
        let acc = subscriptionUnionByManufacturer.get(sub.manufacturerCode);
        if (!acc) {
          acc = emptyPermissions();
          subscriptionUnionByManufacturer.set(sub.manufacturerCode, acc);
        }
        acc.orderEntryAccess = acc.orderEntryAccess || !!perms.orderEntryAccess;
        acc.orderReportAccess =
          acc.orderReportAccess || !!perms.orderReportAccess;
        acc.outstandingReportAccess =
          acc.outstandingReportAccess || !!perms.outstandingReportAccess;
        acc.ledgerReportAccess =
          acc.ledgerReportAccess || !!perms.ledgerReportAccess;
        acc.complaintManagementAccess =
          acc.complaintManagementAccess || !!perms.complaintManagementAccess;
        acc.chatbotAccess = acc.chatbotAccess || !!perms.chatbotAccess;
      }

      return manufacturers.map((manufacturer) => {
        const dealerRequest = requestByManufacturer.get(
          manufacturer.manufacturerCode,
        );
        const granted = dealerRequest?.permissions;

        // Fast path: if the manufacturer never granted permissions to this
        // dealer (no request, or stored permissions absent), the result
        // is guaranteed all-false — skip the subscription map lookup and
        // the AND combine entirely.
        let finalPermissions: SubscriptionPermissions;
        if (!granted) {
          finalPermissions = emptyPermissions();
        } else {
          const subsUnion =
            subscriptionUnionByManufacturer.get(
              manufacturer.manufacturerCode,
            ) ?? emptyPermissions();

          // FINAL PERMISSION LOGIC:
          // true iff the manufacturer assigned the permission AND a
          // currently-valid subscription backs it. Expired / inactive
          // subscriptions, or dealer-disabled subscriptions, are already
          // excluded by the SQL filter above.
          finalPermissions = {
            orderEntryAccess:
              !!granted.orderEntryAccess && subsUnion.orderEntryAccess,
            orderReportAccess:
              !!granted.orderReportAccess && subsUnion.orderReportAccess,
            outstandingReportAccess:
              !!granted.outstandingReportAccess &&
              subsUnion.outstandingReportAccess,
            ledgerReportAccess:
              !!granted.ledgerReportAccess && subsUnion.ledgerReportAccess,
            complaintManagementAccess:
              !!granted.complaintManagementAccess &&
              subsUnion.complaintManagementAccess,
            chatbotAccess: !!granted.chatbotAccess && subsUnion.chatbotAccess,
          };
        }

        return {
          manufacturerCode: manufacturer.manufacturerCode,
          manufacturerName: manufacturer.manufacturerName,
          gstNumber: manufacturer.gstNumber,
          address: manufacturer.address,
          requestedStatus: dealerRequest?.status ?? null,
          permissions: finalPermissions,
        };
      });
    } catch (error) {
      Logger.error(
        `findAll failed for dealer '${dealerCode}': ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }

  async createRequest(
    dealerCode: string,
    dto: CreateDealerRequestDto,
  ): Promise<void> {
    // Validate dealer code from request user
    if (!dealerCode) {
      throw new UnauthorizedException('User identifier not found in token.');
    }

    const { manufacturerCode, requestRemark } = dto;

    // Check if manufacturer exists using manufacturer code
    const manufacturer = await this.manufacturerRepository.findOne({
      where: { manufacturerCode, isActive: true },
    });

    if (!manufacturer) {
      throw new NotFoundException('Manufacturer not found');
    }

    // Check dealer request exists using dealer code and manufacturer code
    const existingRequest = await this.dealerRequestRepository.findOne({
      where: {
        dealerCode,
        manufacturerCode,
      },
    });

    // If dealer request exists, check the status
    if (existingRequest) {
      if (existingRequest.status === DealerStatusEnum.BLACKLISTED) {
        throw new BadRequestException(
          'Dealer was not requested to manufacturer because that dealer is blacklisted for that manufacturer.',
        );
      }

      if (existingRequest.status === DealerStatusEnum.APPROVED) {
        throw new ConflictException('Already approved');
      }

      if (existingRequest.status === DealerStatusEnum.PENDING) {
        throw new ConflictException('A pending request already exists');
      }

      if (existingRequest.status === DealerStatusEnum.REJECTED) {
        // Change status to pending and return success
        existingRequest.status = DealerStatusEnum.PENDING;
        existingRequest.requestRemark = requestRemark || null;
        existingRequest.requestDate = new Date();
        await this.dealerRequestRepository.save(existingRequest);
        return;
      }
    }

    // Request not found, create a new request with pending status
    const newRequest = this.dealerRequestRepository.create({
      dealerCode,
      manufacturerCode,
      requestRemark: requestRemark || undefined,
      status: DealerStatusEnum.PENDING,
      requestDate: new Date(),
    });

    await this.dealerRequestRepository.save(newRequest);
  }
}
