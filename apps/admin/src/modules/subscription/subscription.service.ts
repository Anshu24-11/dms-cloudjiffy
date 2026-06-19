import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import {
  DealerOrderRepository,
  DealerRepository,
  ManufacturerRepository,
  SubscriptionDealerRepository,
  SubscriptionRepository,
} from '@shareable/database/repository';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { IsNull } from 'typeorm';
import { Not } from 'typeorm';
import { In } from 'typeorm';
import { CreateSubscriptionResponseDto } from './dto/create-subscription-response.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { UpdateSubscriptionResponseDto } from './dto/update-subscription-response.dto';
import { ToggleStatusResponseDto } from './dto/toggle-status-response.dto';
import { ListSubscriptionReqDto } from './dto/list-subscription-req.dto';
import { BulkDeleteSubscriptionReqDto } from './dto/bulk-delete-subscription-req.dto';
import { Logger } from '@shareable/logger';
import { GetSubscriptionDetailsResponseDto } from './dto/get-subscription-details-response';
import { GetDealersByManufacturerResDto } from './dto/get-dealers-by-manufacturer-res.dto';
import { DealerEntity } from '@shareable/database/entities';
import * as ExcelJS from 'exceljs';
import { Response } from 'express';
import { GetManufacturerListResDto } from './dto/get-manufacturer-list-res.dto';
import { WhatsAppService } from '@shareable/modules/whatsapp/whatsapp.service';

@Injectable()
export class SubscriptionService {
  constructor(
    private readonly subscriptionRepo: SubscriptionRepository,
    private readonly manufacturerRepo: ManufacturerRepository,
    private readonly dealerRepo: DealerRepository,
    private readonly subscriptionDealerRepo: SubscriptionDealerRepository,
    private readonly whatsappService: WhatsAppService,
    private readonly dealerOrderRepo: DealerOrderRepository,
  ) {}

  async getManufacturerList(): Promise<GetManufacturerListResDto> {
    try {
      const manufacturers = await this.manufacturerRepo.find({
        select: ['manufacturerCode', 'manufacturerName'],
      });

      return {
        manufacturers: manufacturers.map((m) => ({
          manufacturerCode: m.manufacturerCode,
          manufacturerName: m.manufacturerName,
        })),
      };
    } catch (error) {
      Logger.error(error.message, error.stack);
      throw new BadRequestException('Failed to fetch manufacturer list');
    }
  }

  private async generateNewSubscriptionCode(): Promise<string> {
    const lastSubscription = await this.subscriptionRepo.findOne({
      order: { subscriptionCode: 'DESC' },
      where: { subscriptionCode: Not(IsNull()) },
    });
    const lastSubscriptionCode = lastSubscription?.subscriptionCode || '0000';
    const newSubscriptionCode = lastSubscriptionCode
      ? parseInt(lastSubscriptionCode) + 1
      : 1;
    return `${newSubscriptionCode.toString().padStart(4, '0')}`;
  }

  async createSubscription(
    dto: CreateSubscriptionDto,
    createdBy: string,
  ): Promise<CreateSubscriptionResponseDto> {
    try {
      const manufacturer = await this.manufacturerRepo.findOne({
        where: { manufacturerCode: dto.manufacturerCode },
      });
      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      const subscriptionCode = await this.generateNewSubscriptionCode();

      const subscription = this.subscriptionRepo.create({
        ...dto,
        subscriptionCode,
        createdBy,
      });
      await this.subscriptionRepo.save(subscription);

      // fire-and-forget: send whatsapp message in background without blocking the response
      if (
        manufacturer?.whatsappNumber &&
        manufacturer?.whatsappNumber?.trim() !== ''
      ) {
        this.whatsappService
          .sendSubscriptionActivated(manufacturer.whatsappNumber, {
            contactPerson: manufacturer?.contactPerson || '',
            manufacturerName: manufacturer?.manufacturerName || '',
            subscriptionType: subscription?.subscriptionType,
            subscriptionEndDate: `${subscription?.endDate.getDate().toString().padStart(2, '0')}-${(subscription?.endDate.getMonth() + 1).toString().padStart(2, '0')}-${subscription?.endDate.getFullYear()}`,
          })
          .catch((err) =>
            Logger.error(
              `Failed to send WhatsApp for subscription ${subscriptionCode}: ${err?.message}`,
              err?.stack,
              'SubscriptionService.createSubscription',
            ),
          );
      } else {
        Logger.warn(
          'Whatsapp number not found for manufacturer: ' +
            manufacturer?.manufacturerCode +
            ', skipping whatsapp message sending while creating new subscription: ' +
            subscriptionCode,
        );
      }

      return subscription;
    } catch (error) {
      Logger.error(error.message, error.stack);
      throw error;
    }
  }

  async updateSubscription(
    subscriptionCode: string,
    dto: UpdateSubscriptionDto,
    updatedBy: string,
  ): Promise<UpdateSubscriptionResponseDto> {
    try {
      const subscription = await this.subscriptionRepo.findOne({
        where: { subscriptionCode },
      });

      if (!subscription) {
        throw new NotFoundException('Subscription not found');
      }

      if (dto.manufacturerCode) {
        const manufacturer = await this.manufacturerRepo.findOne({
          where: { manufacturerCode: dto.manufacturerCode },
        });
        if (!manufacturer) {
          throw new NotFoundException('Manufacturer not found');
        }
      }

      if (dto?.dealerCodes?.length === 0) {
        await this.subscriptionDealerRepo.delete({
          subscriptionCode,
          manufacturerCode: subscription?.manufacturerCode,
        });
      }

      if (dto?.dealerCodes && dto?.dealerCodes?.length > 0) {
        // Fetch dealers, manufacturer, and existing subscription-dealer rows in parallel
        const [dealers, manufacturer, existingSubsDealers] = await Promise.all([
          this.dealerRepo.find({
            where: { dealerCode: In(dto.dealerCodes) },
            select: ['dealerCode'],
          }),
          this.manufacturerRepo.findOne({
            where: { manufacturerCode: subscription?.manufacturerCode },
            select: ['dealerCodes'],
          }),
          this.subscriptionDealerRepo.find({
            where: {
              subscriptionCode,
              manufacturerCode: subscription?.manufacturerCode,
            },
            select: ['dealerCode'],
          }),
        ]);

        // Validate all dealer codes exist
        if (dealers?.length !== dto?.dealerCodes?.length) {
          const foundCodes = new Set(dealers.map((d) => d.dealerCode));
          const invalidCodes = dto?.dealerCodes?.filter(
            (code) => !foundCodes.has(code),
          );
          throw new BadRequestException(
            `Invalid dealer codes: ${invalidCodes.join(', ')}. This dealer code does not exist in the system.`,
          );
        }

        // Verify dealers belong to this manufacturer
        if (manufacturer?.dealerCodes) {
          const manufacturerDealerSet = new Set(manufacturer.dealerCodes);
          const invalidDealers = dto?.dealerCodes?.filter(
            (code) => !manufacturerDealerSet.has(code),
          );
          if (invalidDealers.length > 0) {
            throw new BadRequestException(
              `Dealers not associated with this manufacturer: ${invalidDealers.join(', ')}`,
            );
          }
        }

        // Compute diffs using a Set for O(1) lookups
        const existingDlrCodeSet = new Set(
          existingSubsDealers.map((r) => r.dealerCode),
        );
        const incomingDlrCodeSet = new Set(dto?.dealerCodes);

        const dlrCodesToInsert = dto?.dealerCodes?.filter(
          (code) => !existingDlrCodeSet.has(code),
        );
        const dlrCodesToRemove = [...existingDlrCodeSet].filter(
          (code) => !incomingDlrCodeSet.has(code),
        );

        // Sync insert new, and remove stale rows — all in parallel
        subscription.dealerCodes = dto.dealerCodes;

        await Promise.all([
          dlrCodesToInsert.length > 0
            ? this.subscriptionDealerRepo.save(
                dlrCodesToInsert.map((dealerCode) =>
                  this.subscriptionDealerRepo.create({
                    subscriptionCode,
                    manufacturerCode: subscription?.manufacturerCode,
                    dealerCode,
                    isActiveInSubscription: false,
                  }),
                ),
              )
            : Promise.resolve(),
          dlrCodesToRemove.length > 0
            ? this.subscriptionDealerRepo.delete({
                subscriptionCode,
                manufacturerCode: subscription?.manufacturerCode,
                dealerCode: In(dlrCodesToRemove),
              })
            : Promise.resolve(),
        ]);
      }

      const updatedSubscription = this.subscriptionRepo.merge(subscription, {
        ...dto,
        subscriptionPermissions: {
          ...subscription.subscriptionPermissions,
          ...dto.subscriptionPermissions,
        },
        updatedBy,
      });

      return await this.subscriptionRepo.save(updatedSubscription);
    } catch (error) {
      Logger.error(error.message, error.stack);
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }

  async toggleStatus(
    subscriptionCode: string,
    updatedBy: string,
  ): Promise<ToggleStatusResponseDto> {
    try {
      const subscription = await this.subscriptionRepo.findOne({
        where: { subscriptionCode },
      });

      if (!subscription) {
        throw new NotFoundException('Subscription not found');
      }

      subscription.isActive = !subscription.isActive;
      subscription.updatedBy = updatedBy;
      const updatedSubscription =
        await this.subscriptionRepo.save(subscription);

      return {
        subscriptionCode: updatedSubscription.subscriptionCode,
        isActive: updatedSubscription.isActive,
      };
    } catch (error) {
      Logger.error(error.message, error.stack);
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }

  async remove(subscriptionCode: string): Promise<void> {
    try {
      const subscription = await this.subscriptionRepo.findOne({
        where: { subscriptionCode },
      });

      if (!subscription) {
        throw new NotFoundException('Subscription not found');
      }

      // check if there is dealer is assoicated with this subscription, if yes then throw error
      if (subscription?.dealerCodes && subscription.dealerCodes.length > 0) {
        throw new BadRequestException(
          `Cannot remove subscription because it has associated dealers. Please remove associated dealers first.`,
        );
      }

      await this.subscriptionRepo.remove(subscription);
      await this.subscriptionDealerRepo.delete({
        subscriptionCode,
        manufacturerCode: subscription.manufacturerCode,
      });

      return;
    } catch (error) {
      Logger.error(error.message, error.stack);
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }

  async bulkRemove(dto: BulkDeleteSubscriptionReqDto): Promise<void> {
    try {
      const subscriptions = await this.subscriptionRepo.find({
        where: { subscriptionCode: In(dto.subscriptionCodes) },
      });

      // check if there is dealer is assoicated with this subscription, if yes then throw error
      for (const subscription of subscriptions) {
        if (subscription?.dealerCodes && subscription.dealerCodes.length > 0) {
          throw new BadRequestException(
            `Cannot remove subscription ${subscription.subscriptionCode} because it has associated dealers. Please remove associated dealers first.`,
          );
        }
      }
      // Delete all found subscriptions
      await this.subscriptionRepo.remove(subscriptions);
      return;
    } catch (error) {
      Logger.error(error.message, error.stack);
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }

  private isValidDate(dateString: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return false;

    const [year, month, day] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day);

    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    );
  }

  async findAll(query: ListSubscriptionReqDto) {
    try {
      const {
        search,
        adminCode,
        manufacturerCode,
        startDate,
        endDate,
        sortBy = 'subscriptionCode',
        sortOrder = 'ASC',
        page = 1,
        limit = 10,
      } = query;

      if (startDate && !this.isValidDate(startDate)) {
        throw new UnprocessableEntityException(
          'startDate must be a valid date in YYYY-MM-DD format',
        );
      }
      if (endDate && !this.isValidDate(endDate)) {
        throw new UnprocessableEntityException(
          'endDate must be a valid date in YYYY-MM-DD format',
        );
      }

      const queryBuilder =
        this.subscriptionRepo.createQueryBuilder('subscription');

      // Manual LEFT JOIN with manufacturer table using manufacturerCode for search
      queryBuilder.leftJoin(
        'MNUFCTR_MAST',
        'manufacturer',
        'subscription.MNF_CODE = manufacturer.MNF_CODE',
      );

      // Search across all subscription fields and manufacturer name
      if (
        search &&
        search?.length > 0 &&
        search !== 'undefined' &&
        search !== 'null'
      ) {
        queryBuilder.andWhere(
          `(
            LOWER(subscription.subscriptionCode) LIKE LOWER(:search)
            OR LOWER(manufacturer.MNF_NAME) LIKE LOWER(:search)
            OR LOWER(CAST(subscription.ALLOW_DLRSNO AS CHAR)) LIKE LOWER(:search)
            OR LOWER(subscription.SUBS_TYPE) LIKE LOWER(:search)
            OR LOWER(subscription.INVC_NMBR) LIKE LOWER(:search)
            OR LOWER(CAST(subscription.START_DATE AS CHAR)) LIKE LOWER(:search)
            OR LOWER(CAST(subscription.END_DATE AS CHAR)) LIKE LOWER(:search)
          )`,
          { search: `%${search}%` },
        );
      }

      // Filter by adminCode (createdBy)
      if (
        adminCode &&
        adminCode?.length > 0 &&
        adminCode !== 'undefined' &&
        adminCode !== 'null'
      ) {
        const whereMethod = search ? 'andWhere' : 'where';
        queryBuilder[whereMethod]('subscription.createdBy = :adminCode', {
          adminCode,
        });
      }

      // Filter by manufacturerCode
      if (
        manufacturerCode &&
        manufacturerCode?.length > 0 &&
        manufacturerCode !== 'undefined' &&
        manufacturerCode !== 'null'
      ) {
        const whereMethod = search || adminCode ? 'andWhere' : 'where';
        queryBuilder[whereMethod](
          'subscription.manufacturerCode = :manufacturerCode',
          {
            manufacturerCode,
          },
        );
      }

      // Filter by Date Range
      if (startDate || endDate) {
        const formattedStartDate = `${startDate} 00:00:00`;
        const formattedEndDate = `${endDate} 23:59:59`;
        const whereMethod =
          search || adminCode || manufacturerCode ? 'andWhere' : 'where';
        if (startDate && endDate) {
          queryBuilder[whereMethod](
            'subscription.createdAt BETWEEN :startDate AND :endDate',
            { startDate: formattedStartDate, endDate: formattedEndDate },
          );
        } else if (startDate) {
          queryBuilder[whereMethod]('subscription.createdAt >= :startDate', {
            startDate: formattedStartDate,
          });
        } else if (endDate) {
          queryBuilder[whereMethod]('subscription.createdAt <= :endDate', {
            endDate: formattedEndDate,
          });
        }
      }

      // Sorting
      queryBuilder.orderBy(`subscription.${sortBy}`, sortOrder);

      // Pagination
      queryBuilder.skip((page - 1) * limit).take(limit);

      // Execute query with count to get entities
      const [subscriptions, total] = await queryBuilder.getManyAndCount();

      // Get subscription codes from paginated results
      const subscriptionCodes = [
        ...new Set(
          subscriptions
            .map((sub) => sub.subscriptionCode)
            .filter((code) => code),
        ),
      ];

      // Fetch active dealer counts from SUBS_DLR for only current page subscriptions
      const activeDealersCountMap = new Map<string, number>();
      if (subscriptionCodes.length > 0) {
        const activeDealerCounts = await this.subscriptionDealerRepo
          .createQueryBuilder('subscriptionDealer')
          .select('subscriptionDealer.subscriptionCode', 'subscriptionCode')
          .addSelect('COUNT(subscriptionDealer.id)', 'activeDealersCount')
          .where(
            'subscriptionDealer.subscriptionCode IN (:...subscriptionCodes)',
            {
              subscriptionCodes,
            },
          )
          .andWhere('subscriptionDealer.isActiveInSubscription = :isActive', {
            isActive: true,
          })
          .groupBy('subscriptionDealer.subscriptionCode')
          .getRawMany();

        activeDealerCounts.forEach((row: Record<string, unknown>) => {
          activeDealersCountMap.set(
            String(row.subscriptionCode),
            Number(row.activeDealersCount ?? 0) || 0,
          );
        });
      }

      // Get all manufacturer codes from results
      const manufacturerCodes = [
        ...new Set(
          subscriptions
            .map((sub) => sub.manufacturerCode)
            .filter((code) => code),
        ),
      ];

      // Fetch manufacturers if we have codes
      const manufacturersMap = new Map();
      if (manufacturerCodes.length > 0) {
        const manufacturers = await this.manufacturerRepo.find({
          where: manufacturerCodes.map((code) => ({ manufacturerCode: code })),
          select: ['manufacturerCode', 'manufacturerName'],
        });
        manufacturers.forEach((m) => {
          manufacturersMap.set(m.manufacturerCode, m.manufacturerName);
        });
      }

      // Map subscriptions to include manufacturer name
      const data = subscriptions.map((subscription) => ({
        ...subscription,
        manufacturerName:
          manufacturersMap.get(subscription.manufacturerCode) || null,
        numberOfActiveDealers:
          activeDealersCountMap.get(subscription.subscriptionCode) || 0,
      }));

      return {
        isError: false,
        message: 'List of subscriptions fetched successfully',
        data,
        meta: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      Logger.error(error.message, error.stack);
      if (
        error instanceof NotFoundException ||
        error instanceof UnprocessableEntityException
      ) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }

  async findBySubscriptionCode(
    subscriptionCode: string,
  ): Promise<GetSubscriptionDetailsResponseDto> {
    try {
      const subscription = await this.subscriptionRepo.findOne({
        where: { subscriptionCode },
      });
      if (!subscription) {
        throw new NotFoundException('Subscription not found');
      }
      const manufacturer = await this.manufacturerRepo.findOne({
        where: { manufacturerCode: subscription.manufacturerCode },
      });
      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      let dealers: DealerEntity[] = [];
      if (subscription?.dealerCodes && subscription.dealerCodes.length !== 0) {
        dealers = await this.dealerRepo.find({
          where: { dealerCode: In(subscription?.dealerCodes) },
        });
      }

      return {
        ...subscription,
        manufacturerName: manufacturer.manufacturerName,
        activeDealerCount: dealers.filter((dealer) => dealer.isActive).length,
        inactiveDealerCount: dealers.filter((dealer) => !dealer.isActive)
          .length,
        dealers: dealers.map((dealer) => ({
          dealerCode: dealer.dealerCode,
          dealerName: dealer.dealerName,
          mobileNumber: dealer.mobileNumber,
          isActive: dealer.isActive,
          gstNumber: dealer.gstNumber,
          email: dealer.email,
          contactPerson: dealer.contactPerson,
          whatsappNumber: dealer.whatsappNumber,
          createdAt: dealer.createdAt,
          updatedAt: dealer.updatedAt,
        })),
      };
    } catch (error) {
      Logger.error(error.message, error.stack);
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }

  async getDealersByManufacturerCode(
    manufacturerCode: string,
  ): Promise<GetDealersByManufacturerResDto> {
    try {
      const manufacturer = await this.manufacturerRepo.findOne({
        where: { manufacturerCode },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }
      let allDealers: DealerEntity[] = [];
      if (manufacturer?.dealerCodes && manufacturer.dealerCodes.length !== 0) {
        allDealers = await this.dealerRepo.find({
          select: ['dealerCode', 'dealerName'],
          where: { dealerCode: In(manufacturer.dealerCodes) },
        });
      }

      return {
        dealers: allDealers.map((dealer) => ({
          dealerCode: dealer.dealerCode,
          dealerName: dealer.dealerName,
        })),
      };
    } catch (error) {
      Logger.error(error.message, error.stack);
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }

  async exportSubscriptions(res: Response) {
    try {
      const queryBuilder =
        this.subscriptionRepo.createQueryBuilder('subscription');

      queryBuilder.leftJoin(
        'MNUFCTR_MAST',
        'manufacturer',
        'subscription.MNF_CODE = manufacturer.MNF_CODE',
      );

      queryBuilder.select([
        'subscription.SUBS_CODE AS subscriptionCode',
        'manufacturer.MNF_NAME AS manufacturerName',
        'subscription.ALLOW_DLRSNO AS allowDealersNo',
        'subscription.SUBS_TYPE AS subscriptionType',
        'subscription.START_DATE AS startDate',
        'subscription.END_DATE AS endDate',
        'subscription.INVC_NMBR AS invoiceNumber',
        'subscription.IS_ACTIVE AS isActive',
        'subscription.CREATED_AT AS createdAt',
        'subscription.CREATED_BY AS createdBy',
      ]);

      const subscriptions = await queryBuilder.getRawMany();

      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Subscriptions');

      worksheet.columns = [
        { header: 'SR. NO.', key: 'srNo', width: 10 },
        { header: 'CODE', key: 'subscriptionCode', width: 20 },
        { header: 'MANUFACTURER NAME', key: 'manufacturerName', width: 30 },
        { header: 'NUMBER OF DEALERS', key: 'numberOfDealers', width: 20 },
        { header: 'SUBSCRIPTION TYPE', key: 'subscriptionType', width: 20 },
        { header: 'START DATE', key: 'startDate', width: 20 },
        { header: 'END DATE', key: 'endDate', width: 20 },
        { header: 'INVOICE NUMBER', key: 'invoiceNumber', width: 20 },
        { header: 'STATUS', key: 'status', width: 15 },
        { header: 'CREATED AT', key: 'createdAt', width: 20 },
        { header: 'CREATED BY', key: 'createdBy', width: 20 },
      ];

      subscriptions.forEach((sub, index) => {
        worksheet.addRow({
          srNo: index + 1,
          subscriptionCode: sub.subscriptionCode,
          manufacturerName: sub.manufacturerName ?? '-',
          numberOfDealers: sub.allowDealersNo ?? 0,
          subscriptionType: sub.subscriptionType,
          startDate: sub.startDate
            ? new Date(sub.startDate as string).toISOString().split('T')[0]
            : '-',
          endDate: sub.endDate
            ? new Date(sub.endDate as string).toISOString().split('T')[0]
            : '-',
          invoiceNumber: sub.invoiceNumber ?? '-',
          status: sub.isActive ? 'ACTIVE' : 'INACTIVE',
          createdAt: sub.createdAt
            ? new Date(sub.createdAt as string).toISOString().split('T')[0]
            : '-',
          createdBy: sub.createdBy ?? '-',
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      res.setHeader(
        'Content-Disposition',
        'attachment; filename=subscriptions.xlsx',
      );

      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      Logger.error(error.message, error.stack);
      throw new BadRequestException('Failed to export subscriptions');
    }
  }

  async removeDealer(
    subscriptionCode: string,
    dealerCode: string,
  ): Promise<void> {
    try {
      const subscription = await this.subscriptionRepo.findOne({
        where: { subscriptionCode },
      });

      if (!subscription) {
        throw new NotFoundException('Subscription not found');
      }

      if (
        !subscription.dealerCodes ||
        !subscription.dealerCodes.includes(dealerCode)
      ) {
        throw new BadRequestException('Dealer not found in this subscription');
      }

      const startDate = new Date(subscription.startDate);
      startDate.setHours(0, 0, 0, 0);

      const endDate = new Date(subscription.endDate);
      endDate.setHours(23, 59, 59, 999);

      const orderExists = await this.dealerOrderRepo
        .createQueryBuilder('dealerOrder')
        .where('dealerOrder.manufacturerCode = :manufacturerCode', {
          manufacturerCode: subscription.manufacturerCode,
        })
        .andWhere('dealerOrder.dealerCode = :dealerCode', { dealerCode })
        .andWhere('dealerOrder.orderDate BETWEEN :start AND :end', {
          start: startDate,
          end: endDate,
        })
        .getOne();

      if (orderExists) {
        throw new BadRequestException(
          'Dealer cannot be deleted because orders exist within subscription period',
        );
      }

      //  Remove from SUBS_MAST
      let dealers = subscription.dealerCodes || [];

      dealers = dealers.filter((code) => code !== dealerCode);
      subscription.dealerCodes = dealers;

      await this.subscriptionRepo.save(subscription);

      // Remove from SUBS_DLR
      await this.subscriptionDealerRepo.delete({
        subscriptionCode,
        manufacturerCode: subscription.manufacturerCode,
        dealerCode,
      });
    } catch (error) {
      Logger.error(error.message, error.stack);
      throw error;
    }
  }
}
