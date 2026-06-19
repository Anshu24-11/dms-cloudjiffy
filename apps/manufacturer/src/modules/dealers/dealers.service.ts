import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import {
  BillingPartyRequestApprovalRepository,
  DealerRepository,
  DealerRequestRepository,
  ManufacturerRepository,
  SubscriptionDealerRepository,
  SubscriptionRepository,
  PartyGroupRepository,
  PartyMappingRepository,
  PartyRepository,
} from '@shareable/database/repository';
import { SubscriptionPermissions } from '@shareable/interface';
import {
  CreateDealerReqDto,
  GetDealersRequestDto,
  UpdateBillingPartyStatusReqDto,
  UpdateDealerPermissionReqDto,
  UpdateDealerStatusReqDto,
} from './dto/req';
import { BillingPartyApprovalStatus, DealerStatusEnum } from '@shareable/enum';
import {
  DealerPermissionResDto,
  UpdateDealerPermissionResDto,
} from './dto/res';
import { UpdateDealerReqDto } from 'apps/admin/src/modules/dealer/dto/req';
import { In, Like } from 'typeorm';
import {
  FetchPartyDetailsResDto,
  GetDealerDetailsResDto,
  GetDealersResponseDto,
  UpdateBillingPartyStatusResDto,
  UpdateDealerStatusResDto,
} from './dto/res';
import { SubscriptionDealerEntity } from '@shareable/database/entities';
import { Workbook } from 'exceljs';
import { Response } from 'express';
import { WhatsAppService } from '@shareable/modules/whatsapp/whatsapp.service';

@Injectable()
export class DealersService {
  constructor(
    private readonly dealerRepository: DealerRepository,
    private readonly subscriptionRepository: SubscriptionRepository,
    private readonly subscriptionDealerRepository: SubscriptionDealerRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly dealerRequestRepository: DealerRequestRepository,
    private readonly billingPartyRequestApprovalRepository: BillingPartyRequestApprovalRepository,
    private readonly partyMappingRepository: PartyMappingRepository,
    private readonly partyGroupRepository: PartyGroupRepository,
    private readonly partyRepository: PartyRepository,
    private readonly whatsappService: WhatsAppService,
  ) {}

  async getDealerPermissions(
    dealerCode: string,
    manufacturerCode: string,
  ): Promise<DealerPermissionResDto> {
    // Check if dealer exists

    const [dealer, manufacturer] = await Promise.all([
      this.dealerRepository.findOne({
        where: { dealerCode },
      }),
      this.manufacturerRepository.findOne({
        where: { manufacturerCode },
      }),
    ]);

    if (!dealer) {
      throw new NotFoundException(`Dealer with code '${dealerCode}' not found`);
    }

    if (!manufacturer) {
      throw new NotFoundException(
        `Manufacturer with code '${manufacturerCode}' not found`,
      );
    }

    const approvedDealerRequest = await this.dealerRequestRepository.findOne({
      where: {
        dealerCode,
        manufacturerCode,
      },
    });

    if (!approvedDealerRequest) {
      throw new NotFoundException(
        `Dealer with code '${dealerCode}' is not found for manufacturer '${manufacturerCode}'`,
      );
    }

    if (approvedDealerRequest.status !== DealerStatusEnum.APPROVED) {
      throw new NotFoundException(
        `Dealer with code '${dealerCode}' is not approved for manufacturer '${manufacturerCode}'`,
      );
    }
    // 1. Fetch all active and non-expired subscriptions for this dealer and manufacturer
    const activeSubscriptions = await this.subscriptionRepository
      .createQueryBuilder('subscription')
      .innerJoin(
        SubscriptionDealerEntity,
        'subsDealer',
        'subsDealer.subscriptionCode = subscription.subscriptionCode ' +
          'AND subsDealer.manufacturerCode = subscription.manufacturerCode ' +
          'AND subsDealer.dealerCode = :dealerCode ' +
          'AND subsDealer.isActiveInSubscription = true',
        { dealerCode },
      )
      .where('subscription.manufacturerCode = :manufacturerCode', {
        manufacturerCode,
      })
      .andWhere('subscription.isActive = :isActive', { isActive: true })
      .andWhere('subscription.endDate >= :now', { now: new Date() })
      .andWhere('FIND_IN_SET(:dealerCode, subscription.dealerCodes)', {
        dealerCode,
      })
      .getMany();

    if (activeSubscriptions.length === 0) {
      throw new NotFoundException(
        `Dealer is not associated with any active subscription.`,
      );
    }

    // Consolidated permission list: if any subscription has a permission as true, it becomes true
    const editablePermissions: SubscriptionPermissions = {
      orderEntryAccess: false,
      orderReportAccess: false,
      outstandingReportAccess: false,
      ledgerReportAccess: false,
      complaintManagementAccess: false,
      chatbotAccess: false,
    };

    activeSubscriptions.forEach((sub) => {
      const p = sub.subscriptionPermissions;
      if (p) {
        Object.keys(editablePermissions).forEach(
          (key: keyof SubscriptionPermissions) => {
            editablePermissions[key] = editablePermissions[key] || !!p[key];
          },
        );
      }
    });

    // 2. Fetch real permissions from the dealer_request table (approved dealer)
    const realPermissions = approvedDealerRequest.permissions ?? {};

    return {
      editablePermissions,
      permissions: realPermissions,
    };
  }

  async updateDealerPermissions(
    dealerCode: string,
    manufacturerCode: string,
    body: UpdateDealerPermissionReqDto,
  ): Promise<UpdateDealerPermissionResDto> {
    // Check if dealer exists
    const dealer = await this.dealerRepository.findOne({
      where: { dealerCode },
    });

    if (!dealer) {
      throw new NotFoundException(`Dealer with code '${dealerCode}' not found`);
    }

    // Only update permissions for approved dealer request
    const approvedDealerRequest = await this.dealerRequestRepository.findOne({
      where: {
        dealerCode,
        manufacturerCode,
        status: DealerStatusEnum.APPROVED,
      },
    });

    if (!approvedDealerRequest) {
      throw new NotFoundException(
        `Dealer with code '${dealerCode}' is not approved for manufacturer '${manufacturerCode}'`,
      );
    }

    // 1. Fetch all active and non-expired subscriptions for this dealer and manufacturer
    const activeSubscriptions = await this.subscriptionRepository
      .createQueryBuilder('subscription')
      .innerJoin(
        SubscriptionDealerEntity,
        'subsDealer',
        'subsDealer.subscriptionCode = subscription.subscriptionCode ' +
          'AND subsDealer.manufacturerCode = subscription.manufacturerCode ' +
          'AND subsDealer.dealerCode = :dealerCode ' +
          'AND subsDealer.isActiveInSubscription = true',
        { dealerCode },
      )
      .where('subscription.manufacturerCode = :manufacturerCode', {
        manufacturerCode,
      })
      .andWhere('subscription.isActive = :isActive', { isActive: true })
      .andWhere('subscription.endDate >= :now', { now: new Date() })
      .andWhere('FIND_IN_SET(:dealerCode, subscription.dealerCodes)', {
        dealerCode,
      })
      .getMany();

    console.log('activeSubscriptions', activeSubscriptions);

    if (activeSubscriptions.length === 0) {
      throw new NotFoundException(
        `Dealer is not associated with any active subscription subscription.`,
      );
    }

    // Consolidated permission list: if any subscription has a permission as true, it becomes true
    const editablePermissions: SubscriptionPermissions = {
      orderEntryAccess: false,
      orderReportAccess: false,
      outstandingReportAccess: false,
      ledgerReportAccess: false,
      complaintManagementAccess: false,
      chatbotAccess: false,
    };

    activeSubscriptions.forEach((sub) => {
      const p = sub.subscriptionPermissions;
      if (p) {
        Object.keys(editablePermissions).forEach(
          (key: keyof SubscriptionPermissions) => {
            editablePermissions[key] = editablePermissions[key] || !!p[key];
          },
        );
      }
    });

    // Validate: no permission in the request can be true if it's not editable
    const invalidPermissions = Object.keys(
      body.permissions as unknown as SubscriptionPermissions,
    ).filter(
      (key: keyof SubscriptionPermissions) =>
        body.permissions[key] === true && !editablePermissions[key],
    );

    if (invalidPermissions.length > 0) {
      throw new BadRequestException(
        `Cannot enable permissions not granted by any active subscription: ${invalidPermissions.join(', ')}`,
      );
    }

    approvedDealerRequest.permissions = body.permissions;

    const updatedDealerRequest = await this.dealerRequestRepository.save(
      approvedDealerRequest,
    );

    return { permissions: updatedDealerRequest.permissions };
  }

  private async generateDealerCode(name: string): Promise<string> {
    let prefix = '';
    const words = name.trim().split(/\s+/);

    if (words.length > 1) {
      // Take the first letter of each word to form the prefix
      // prefix = words.map((word) => word.charAt(0).toUpperCase()).join('');
      prefix = `${words[0][0].toUpperCase()}${words[1][0].toUpperCase()}`;
    } else {
      // Use the first two letters of the word as the prefix
      prefix = name.substring(0, 2).toUpperCase();
    }

    // Find the last code with this prefix
    const lastDealer = await this.dealerRepository.findOne({
      where: { dealerCode: Like(`${prefix}%`) },
      order: { dealerCode: 'DESC' },
    });

    let counter = 1;
    if (lastDealer) {
      const lastCode = lastDealer.dealerCode;
      const lastCounterStr = lastCode.replace(prefix, '');
      const lastCounter = parseInt(lastCounterStr, 10);
      if (!isNaN(lastCounter)) {
        counter = lastCounter + 1;
      }
    }

    const counterStr = counter.toString().padStart(4, '0');
    return `${prefix}${counterStr}`;
  }

  private async checkUniqueness(
    dto: CreateDealerReqDto | UpdateDealerReqDto,
    currentCode?: string,
  ) {
    // Dealer Checks
    const dealerConditions: any[] = [];
    if (dto?.email) dealerConditions.push({ email: dto?.email });

    if (dto?.mobileNumber)
      dealerConditions.push({ mobileNumber: dto?.mobileNumber });

    if (dto?.whatsappNumber)
      dealerConditions.push({ whatsappNumber: dto?.whatsappNumber });

    if (dto?.gstNumber && dto?.gstNumber?.trim() !== '') {
      if (dto?.gstNumber !== 'URP') {
        dealerConditions.push({ gstNumber: dto?.gstNumber });
      }
    }

    if (dealerConditions && dealerConditions?.length > 0) {
      const existingDealer = await this.dealerRepository.findOne({
        where: dealerConditions,
      });

      if (existingDealer && existingDealer.dealerCode !== currentCode) {
        if (dto?.email && existingDealer.email === dto?.email)
          throw new ConflictException('Dealer with this email already exists');
        if (dto?.gstNumber && dto?.gstNumber?.trim() !== '') {
          if (
            dto?.gstNumber !== 'URP' &&
            existingDealer.gstNumber === dto?.gstNumber
          )
            throw new ConflictException(
              'Dealer with this GST number already exists',
            );
        }
        if (
          dto?.mobileNumber &&
          existingDealer.mobileNumber === dto?.mobileNumber
        )
          throw new ConflictException(
            'Dealer with this mobile number already exists',
          );
        if (
          dto?.whatsappNumber &&
          existingDealer.whatsappNumber === dto?.whatsappNumber
        )
          throw new ConflictException(
            'Dealer with this whatsapp number already exists',
          );
      }
    }
  }

  private validateWhatsappNumbers(
    dto: CreateDealerReqDto | UpdateDealerReqDto,
  ) {
    const numbers = [
      dto.whatsappNumber,
      dto.whatsappNumber2,
      dto.whatsappNumber3,
      dto.whatsappNumber4,
      dto.whatsappNumber5,
      dto.whatsappNumber6,
      dto.whatsappNumber7,
      dto.whatsappNumber8,
      dto.whatsappNumber9,
      dto.whatsappNumber10,
    ]
      .filter(
        (num): num is string => typeof num === 'string' && num.trim() !== '',
      )
      .map((num) => num.trim());

    const seen = new Set<string>();
    const duplicates = new Set<string>();
    for (const num of numbers) {
      if (seen.has(num)) {
        duplicates.add(num);
      } else {
        seen.add(num);
      }
    }
    if (duplicates.size > 0) {
      throw new ConflictException(
        `Duplicate WhatsApp numbers: ${[...duplicates].join(', ')}`,
      );
    }
  }
  async create(dto: CreateDealerReqDto, createdBy: string) {
    try {
      dto.gstNumber = dto.gstNumber?.trim() === '' ? null : dto.gstNumber;
      // Check if manufacturer exists
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode: dto.manufacturerCode },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      this.validateWhatsappNumbers(dto);

      await this.checkUniqueness(dto);

      const dealerCode = await this.generateDealerCode(dto.dealerName);

      // Create Dealer record
      const dealer = this.dealerRepository.create({
        dealerCode,
        ...dto,
        createdBy,
        manufacturerCodes: [manufacturer.manufacturerCode],
        isActive: dto.isActive ?? false,
      });

      const savedDealer = await this.dealerRepository.save(dealer);

      // Create Dealer Request record
      const dealerRequest = this.dealerRequestRepository.create({
        dealerCode: savedDealer.dealerCode,
        manufacturerCode: dto.manufacturerCode,
        status: DealerStatusEnum.APPROVED,
        requestDate: new Date(),
      });

      const savedDealerRequest =
        await this.dealerRequestRepository.save(dealerRequest);

      // Update Manufacturer dealerCodes
      const currentDealerCodes = manufacturer.dealerCodes || [];
      if (!currentDealerCodes.includes(savedDealer.dealerCode)) {
        currentDealerCodes.push(savedDealer.dealerCode);
        manufacturer.dealerCodes = currentDealerCodes;
        await this.manufacturerRepository.save(manufacturer);
      }

      return {
        ...savedDealer,
        status: DealerStatusEnum.APPROVED,
        requestDate: savedDealerRequest.requestDate,
        dealerRequestStatus: savedDealerRequest.status,
        dealerRequestCreatedAt: savedDealerRequest.createdAt,
        dealerRequestUpdatedAt: savedDealerRequest.updatedAt,
      };
    } catch (error) {
      Logger.error(error.message, error.stack);
      throw error;
    }
  }

  // async getCreatedByList(
  //   manufacturerCode: string,
  // ): Promise<GetCreatedByListResDto> {
  //   const manufacturer = await this.manufacturerRepository.findOne({
  //     where: { manufacturerCode: manufacturerCode },
  //   });

  //   if (!manufacturer) {
  //     throw new NotFoundException('Manufacturer not found');
  //   }

  //   const creators = await this.dealerRequestRepository
  //     .createQueryBuilder('dealerRequest')
  //     .leftJoin('dealerRequest.dealer', 'dealer')
  //     .select('dealer.createdBy', 'createdBy')
  //     .where('dealerRequest.manufacturerCode = :manufacturerCode', {
  //       manufacturerCode,
  //     })
  //     .andWhere('dealer.createdBy IS NOT NULL')
  //     .groupBy('dealer.createdBy')
  //     .getRawMany();

  //   return {
  //     names: creators.map((c) => c.createdBy).filter(Boolean),
  //   };
  // }

  async getDealerRequests(
    manufacturerCode: string,
    dto: GetDealersRequestDto,
  ): Promise<GetDealersResponseDto> {
    const {
      page = 1,
      limit = 10,
      search,
      status,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = dto;
    const skip = (page - 1) * limit;
    const manufacturer = await this.manufacturerRepository.findOne({
      where: { manufacturerCode: manufacturerCode },
    });

    if (!manufacturer) {
      throw new NotFoundException('Manufacturer not found');
    }

    const queryBuilder = this.dealerRequestRepository
      .createQueryBuilder('dealerRequest')
      .where('dealerRequest.manufacturerCode = :manufacturerCode', {
        manufacturerCode,
      })
      .leftJoinAndSelect('dealerRequest.dealer', 'dealer');

    if (status) {
      queryBuilder.andWhere('dealerRequest.status = :status', { status });
    }

    if (search?.trim()) {
      const term = `%${search.toLowerCase()}%`;

      queryBuilder.andWhere(
        `(LOWER(dealerRequest.dealerCode) LIKE :term OR LOWER(dealer.dealerName) LIKE :term)`,
        { term },
      );
    }

    let orderColumn: string;
    if (sortBy) {
      if (sortBy.includes('.')) {
        orderColumn = sortBy;
      } else {
        orderColumn = `dealerRequest.${sortBy}`;
      }
    } else {
      orderColumn = 'dealerRequest.createdAt';
    }

    queryBuilder.orderBy(orderColumn, sortOrder as 'ASC' | 'DESC');

    queryBuilder.skip(skip).take(limit);

    const [items, total] = await queryBuilder.getManyAndCount();

    const data = items.map((item) => ({
      id: item.id,
      dealerCode: item.dealerCode,
      manufacturerCode: item.manufacturerCode,
      status: item.status,
      requestDate: item.requestDate,
      requestRemark: item?.requestRemark ?? null,
      dealer: item.dealer
        ? {
            code: item.dealer.dealerCode,
            dealerName: item.dealer.dealerName,
            email: item.dealer.email,
            mobileNumber: item.dealer.mobileNumber,
            gstNumber: item.dealer.gstNumber,
            address: item.dealer.address,
            contactPerson: item.dealer.contactPerson,
            whatsappNumber: item.dealer.whatsappNumber,
            createdBy: item.dealer.createdBy,
            updatedBy: item.dealer.updatedBy,
          }
        : undefined,
    }));

    return {
      isError: false,
      message: 'Dealer requests retrieved successfully',
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async updateDealerStatus(
    dto: UpdateDealerStatusReqDto,
    manufacturerCode: string,
    dealerRequestId: number,
  ): Promise<UpdateDealerStatusResDto> {
    const { status, rejectionReason, confirm } = dto;

    try {
      if (status === DealerStatusEnum.PENDING) {
        throw new BadRequestException('Cannot update status to PENDING');
      }

      // Fetch the dealer request
      const dealerRequest = await this.dealerRequestRepository.findOne({
        where: {
          id: dealerRequestId,
        },
      });

      if (!dealerRequest) {
        throw new NotFoundException(`Dealer request not found`);
      }

      // Validate Manufacturer exists
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode: dealerRequest.manufacturerCode },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      // Validate Dealer exists
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode: dealerRequest.dealerCode },
      });

      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }

      // Handle REJECTED status
      if (status === DealerStatusEnum.REJECTED) {
        if (
          dealerRequest.status !== DealerStatusEnum.PENDING &&
          dealerRequest.status !== DealerStatusEnum.APPROVED
        ) {
          throw new BadRequestException(
            `Cannot reject dealer request with status '${dealerRequest.status}'`,
          );
        }

        const associatedSubscriptions =
          await this.getAssociatedSubscriptionCodes(
            dealerRequest.dealerCode,
            dealerRequest.manufacturerCode,
          );

        if (associatedSubscriptions.length > 0 && !confirm) {
          return {
            dealerCode: dealerRequest.dealerCode,
            status: dealerRequest.status,
            confirmationRequired: true,
            subscriptionCodes: associatedSubscriptions,
          };
        }

        if (!confirm && associatedSubscriptions.length === 0) {
          return {
            dealerCode: dealerRequest.dealerCode,
            status: dealerRequest.status,
            confirmationRequired: true,
            subscriptionCodes: [],
          };
        }

        if (confirm) {
          dealerRequest.status = DealerStatusEnum.REJECTED;
          dealerRequest.rejectionReason = rejectionReason
            ? rejectionReason
            : null;
          dealerRequest.responseDate = new Date();
          dealerRequest.responseBy = String(manufacturerCode);

          await this.dealerRequestRepository.save(dealerRequest);

          if (associatedSubscriptions.length > 0) {
            await this.removeDealerFromSubscriptions(
              dealerRequest.dealerCode,
              dealerRequest.manufacturerCode,
            );
          }

          if (manufacturer) {
            const currentDealerCodes = manufacturer.dealerCodes || [];
            manufacturer.dealerCodes = currentDealerCodes.filter(
              (code) => code !== dealerRequest.dealerCode,
            );
            await this.manufacturerRepository.save(manufacturer);
          }

          if (dealer) {
            const currentMnfCodes = dealer.manufacturerCodes || [];
            dealer.manufacturerCodes = currentMnfCodes.filter(
              (code) => code !== dealerRequest.manufacturerCode,
            );
            await this.dealerRepository.save(dealer);
          }

          if (dealer.whatsappNumber?.trim()) {
            const rejectionDate = dealerRequest.responseDate;
            const formattedDate = [
              rejectionDate.getDate().toString().padStart(2, '0'),
              (rejectionDate.getMonth() + 1).toString().padStart(2, '0'),
              rejectionDate.getFullYear(),
            ].join('-');

            this.whatsappService
              .sendDealerRequestRejected(dealer.whatsappNumber, {
                contactPersonDealerName: [
                  dealer.contactPerson,
                  dealer.dealerName,
                ]
                  .filter(Boolean)
                  .join(' '),
                email: dealer.email,
                manufacturerName: manufacturer.manufacturerName || '',
                rejectionDate: formattedDate,
              })
              .catch((err) => {
                Logger.error(
                  `Failed WhatsApp for dealer rejection ${dealer.dealerCode}: ${
                    err?.response?.data?.error?.message || err.message
                  }`,
                  err?.stack,
                  'DealersService.updateDealerStatus',
                );
              });
          }

          return {
            dealerCode: dealerRequest.dealerCode,
            status: dealerRequest.status,
          };
        }
      }

      // Handle BLACKLIST status
      if (status === DealerStatusEnum.BLACKLISTED) {
        if (dealerRequest.status !== DealerStatusEnum.APPROVED) {
          throw new BadRequestException(
            `Cannot blacklist dealer request with status '${dealerRequest.status}'. Only APPROVED dealers can be blacklisted.`,
          );
        }

        const associatedSubscriptions =
          await this.getAssociatedSubscriptionCodes(
            dealerRequest.dealerCode,
            dealerRequest.manufacturerCode,
          );

        if (associatedSubscriptions.length > 0 && !confirm) {
          return {
            dealerCode: dealerRequest.dealerCode,
            status: dealerRequest.status,
            confirmationRequired: true,
            subscriptionCodes: associatedSubscriptions,
          };
        }

        if (associatedSubscriptions.length === 0 && !confirm) {
          return {
            dealerCode: dealerRequest.dealerCode,
            status: dealerRequest.status,
            confirmationRequired: true,
            subscriptionCodes: [],
          };
        }

        if (confirm) {
          dealerRequest.status = DealerStatusEnum.BLACKLISTED;
          dealerRequest.responseDate = new Date();
          dealerRequest.responseBy = String(manufacturerCode);

          await this.dealerRequestRepository.save(dealerRequest);

          if (associatedSubscriptions.length > 0) {
            await this.removeDealerFromSubscriptions(
              dealerRequest.dealerCode,
              dealerRequest.manufacturerCode,
            );
          }

          if (manufacturer) {
            const currentDealerCodes = manufacturer.dealerCodes || [];
            manufacturer.dealerCodes = currentDealerCodes.filter(
              (code) => code !== dealerRequest.dealerCode,
            );
            await this.manufacturerRepository.save(manufacturer);
          }

          if (dealer) {
            const currentMnfCodes = dealer.manufacturerCodes || [];
            dealer.manufacturerCodes = currentMnfCodes.filter(
              (code) => code !== dealerRequest.manufacturerCode,
            );
            await this.dealerRepository.save(dealer);
          }

          return {
            dealerCode: dealerRequest.dealerCode,
            status: dealerRequest.status,
          };
        }
      }

      // Handle APPROVED status
      if (status === DealerStatusEnum.APPROVED) {
        if (!confirm) {
          return {
            dealerCode: dealerRequest.dealerCode,
            status: dealerRequest.status,
            confirmationRequired: true,
          };
        }

        if (confirm) {
          // Update Dealer Request status
          dealerRequest.status = DealerStatusEnum.APPROVED;
          dealerRequest.responseDate = new Date();
          dealerRequest.responseBy = String(manufacturerCode);
          await this.dealerRequestRepository.save(dealerRequest);

          // Update Manufacturer dealerCodes
          const currentDealerCodes = manufacturer.dealerCodes || [];
          if (!currentDealerCodes.includes(dealerRequest.dealerCode)) {
            currentDealerCodes.push(dealerRequest.dealerCode);
            manufacturer.dealerCodes = currentDealerCodes;
            await this.manufacturerRepository.save(manufacturer);
          }

          // Update Dealer master manufacturerCodes and status
          if (dealer) {
            const currentMnfCodes = dealer.manufacturerCodes || [];
            if (!currentMnfCodes.includes(dealerRequest.manufacturerCode)) {
              currentMnfCodes.push(dealerRequest.manufacturerCode);
              dealer.manufacturerCodes = currentMnfCodes;
              await this.dealerRepository.save(dealer);
            }
          }

          // fire-and-forget WhatsApp notification
          if (dealer.whatsappNumber?.trim()) {
            const approvalDate = dealerRequest.responseDate;
            const formattedDate = [
              approvalDate.getDate().toString().padStart(2, '0'),
              (approvalDate.getMonth() + 1).toString().padStart(2, '0'),
              approvalDate.getFullYear(),
            ].join('-');

            this.whatsappService
              .sendDealerRequestApproved(dealer.whatsappNumber, {
                contactPersonDealerName: [
                  dealer.contactPerson,
                  dealer.dealerName,
                ]
                  .filter(Boolean)
                  .join(' '),
                email: dealer.email,
                manufacturerName: manufacturer.manufacturerName || '',
                approvalDate: formattedDate,
              })
              .catch((err) => {
                Logger.error(
                  `Failed WhatsApp for dealer approval ${dealer.dealerCode}: ${
                    err?.response?.data?.error?.message || err.message
                  }`,
                  err?.stack,
                  'DealersService.updateDealerStatus',
                );
              });
          }

          return {
            dealerCode: dealerRequest.dealerCode,
            status: dealerRequest.status,
          };
        }
      }

      throw new BadRequestException('Invalid status provided');
    } catch (error) {
      Logger.error(error.message, error.stack);
      throw error;
    }
  }

  private async getAssociatedSubscriptionCodes(
    dealerCode: string,
    manufacturerCode: string,
  ): Promise<string[]> {
    const subscriptions = await this.subscriptionRepository
      .createQueryBuilder('subscription')
      .select('subscription.subscriptionCode')
      .where('subscription.manufacturerCode = :manufacturerCode', {
        manufacturerCode,
      })
      .andWhere('FIND_IN_SET(:dealerCode, subscription.dealerCodes)', {
        dealerCode,
      })
      .getMany();

    return subscriptions.map((s) => s.subscriptionCode);
  }

  private async removeDealerFromSubscriptions(
    dealerCode: string,
    manufacturerCode: string,
  ): Promise<void> {
    const subscriptions = await this.subscriptionRepository.find({
      where: { manufacturerCode },
    });

    const affectedSubscriptions = subscriptions.filter((sub) =>
      sub.dealerCodes?.includes(dealerCode),
    );

    for (const subscription of affectedSubscriptions) {
      subscription.dealerCodes = (subscription.dealerCodes || []).filter(
        (code) => code !== dealerCode,
      );
      await this.subscriptionRepository.save(subscription);
    }

    await this.subscriptionDealerRepository.delete({
      dealerCode,
      manufacturerCode,
    });
  }

  async getDealerDetails(
    manufacturerCode: string,
    dealerCode: string,
  ): Promise<GetDealerDetailsResDto> {
    // Fetch dealer data
    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode },
      });

      if (!dealer) {
        throw new NotFoundException(
          `Dealer with code '${dealerCode}' not found`,
        );
      }

      // Fetch billing party requests for this dealer and manufacturer
      const billingPartyRequests =
        await this.billingPartyRequestApprovalRepository.find({
          where: { manufacturerCode, dealerCode },
          relations: ['billingParty'],
        });
      const approvedRequests = billingPartyRequests.filter(
        (req) => req.approvalStatus === BillingPartyApprovalStatus.APPROVED,
      );

      // Count active and inactive approved billing parties
      const activeBillingPartiesCount = approvedRequests.filter(
        (req) => req.billingParty?.isActive,
      ).length;
      const inactiveBillingPartiesCount =
        approvedRequests.length - activeBillingPartiesCount;

      // Combine and return
      return {
        ...dealer,
        activeBillingPartiesCount,
        inactiveBillingPartiesCount,
        approvals: billingPartyRequests.map((req) => ({
          requestId: req.id,
          approvalStatus: req.approvalStatus,
          billingParties: {
            id: req.billingParty.id,
            partyName: req.billingParty.partyName,
            gstNumber: req.billingParty.gstNumber,
            mobileNumber: req.billingParty.mobileNumber,
            email: req.billingParty.email,
            isActive: req.billingParty.isActive,
          },
        })),
      };
    } catch (error) {
      Logger.error(error.message, error.stack);
      throw error;
    }
  }

  async updateBillingPartyStatus(
    dto: UpdateBillingPartyStatusReqDto,
    manufacturerCode: string,
    requestId: number,
  ): Promise<UpdateBillingPartyStatusResDto> {
    const { status, rejectionReason } = dto;

    try {
      // Fetch the billing party request
      const request = await this.billingPartyRequestApprovalRepository.findOne({
        where: { id: requestId },
      });

      if (!request) {
        throw new NotFoundException(
          `Billing party request with ID '${requestId}' not found`,
        );
      }

      if (status === BillingPartyApprovalStatus.APPROVED) {
        request.approvedBy = String(manufacturerCode);
        request.approvedAt = new Date();
        request.updatedAt = new Date();
        request.updatedBy = String(manufacturerCode);
        request.approvalStatus = BillingPartyApprovalStatus.APPROVED;
        // Update Dealer master billingPartyIds
        // add approved billing‑party id into the manufacturer master record
        const manufacturer = await this.manufacturerRepository.findOne({
          where: { manufacturerCode },
        });

        if (manufacturer) {
          const currentBpIds = manufacturer.billingPartyIds || [];
          if (!currentBpIds.includes(request.billingPartyId)) {
            currentBpIds.push(request.billingPartyId);
            manufacturer.billingPartyIds = currentBpIds;
            await this.manufacturerRepository.save(manufacturer);
          }
        }
      } else if (status === BillingPartyApprovalStatus.REJECTED) {
        request.rejectionReason = rejectionReason ? rejectionReason : null;
        request.rejectedBy = String(manufacturerCode);
        request.rejectedAt = new Date();
        request.updatedBy = String(manufacturerCode);
        request.approvalStatus = BillingPartyApprovalStatus.REJECTED;
        const manufacturer = await this.manufacturerRepository.findOne({
          where: { manufacturerCode },
        });
        if (manufacturer) {
          const currentBpIds = manufacturer.billingPartyIds || [];
          manufacturer.billingPartyIds = currentBpIds.filter(
            (id) => id !== request.billingPartyId,
          );
          await this.manufacturerRepository.save(manufacturer);
        }
      }

      const savedRequest =
        await this.billingPartyRequestApprovalRepository.save(request);

      // convert to response DTO to satisfy typing (id should be string, etc.)
      const result: UpdateBillingPartyStatusResDto = {
        id: savedRequest.id,
        approvalStatus: savedRequest.approvalStatus,
      };

      return result;
    } catch (error) {
      Logger.error(error.message, error.stack);
      throw error;
    }
  }

  async exportDealers(manufacturerCode: string, res: Response) {
    try {
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode },
      });

      if (!manufacturer) {
        throw new BadRequestException('Manufacturer code is required');
      }

      const dealerRequests = await this.dealerRequestRepository
        .createQueryBuilder('dr')
        .leftJoinAndSelect('dr.dealer', 'd')
        .where('dr.manufacturerCode = :manufacturerCode', { manufacturerCode })
        .getMany();

      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Dealers');

      worksheet.columns = [
        { header: 'SR. NO.', key: 'srNo', width: 10 },
        { header: 'CODE', key: 'code', width: 20 },
        { header: 'DEALER NAME', key: 'name', width: 30 },
        { header: 'GST NO.', key: 'gst', width: 20 },
        { header: 'ADDRESS', key: 'address', width: 30 },
        { header: 'MOBILE NO.', key: 'mobile', width: 15 },
        { header: 'CONTACT PERSON', key: 'contactPerson', width: 20 },
        { header: 'WHATSAPP NO.', key: 'whatsapp', width: 15 },
        { header: 'LOGIN EMAIL', key: 'email', width: 25 },
        { header: 'STATUS', key: 'status', width: 15 },
        { header: 'CREATED AT', key: 'createdAt', width: 20 },
        { header: 'CREATED BY', key: 'createdBy', width: 20 },
      ];

      dealerRequests.forEach((dr, index) => {
        worksheet.addRow({
          srNo: index + 1,
          code: dr?.dealerCode,
          name: dr?.dealer?.dealerName,
          gst: dr?.dealer?.gstNumber,
          address: dr?.dealer?.address || '-',
          mobile: dr?.dealer?.mobileNumber,
          contactPerson: dr?.dealer?.contactPerson || '-',
          whatsapp: dr?.dealer?.whatsappNumber || '-',
          email: dr?.dealer?.email,
          status: dr?.status,
          createdAt: dr?.dealer?.createdAt
            ? new Date(dr?.dealer?.createdAt).toISOString().split('T')[0]
            : '-',
          createdBy: dr?.dealer?.createdBy || '-',
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );

      const fileName = `Dealers_${manufacturerCode}_${new Date()
        .toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' })
        .replace(' ', 'T')
        .replace(/:/g, '-')}.xlsx`;

      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${fileName}"`,
      );

      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      Logger.log(error);
      throw error;
    }
  }

  async fetchDeliveryAddressDetails(
    manufacturerCode: string,
    dealerCode: string,
  ): Promise<FetchPartyDetailsResDto[]> {
    const mappings = await this.partyMappingRepository.find({
      where: { manufacturerCode, dealerCode },
    });
    if (mappings.length === 0) {
      throw new NotFoundException(
        `Mapping not found for dealer '${dealerCode}' under manufacturer '${manufacturerCode}'`,
      );
    }
    const groupCodes = [...new Set(mappings.map((m) => m.groupCode))];
    const partyCodes = [...new Set(mappings.map((m) => m.partyCode))];
    const [groups, parties] = await Promise.all([
      this.partyGroupRepository.find({
        where: { manufacturerCode, groupCode: In(groupCodes) },
      }),
      this.partyRepository.find({
        where: { manufacturerCode, partyCode: In(partyCodes) },
      }),
    ]);
    const groupMap = new Map(groups.map((g) => [g.groupCode, g]));
    const partyMap = new Map(parties.map((p) => [p.partyCode, p]));
    return mappings.map((mapping) => {
      const { groupCode, partyCode } = mapping;
      const group = groupMap.get(groupCode);
      const party = partyMap.get(partyCode);
      if (!group) {
        throw new NotFoundException(
          `Party Group not found for code '${groupCode}'`,
        );
      }
      if (!party) {
        throw new NotFoundException(
          `Party Address not found for code '${partyCode}'`,
        );
      }
      return {
        partyName: party.partyName,
        address: party.address ?? '',
        groupName: group.groupName,
      };
    });
  }
}
