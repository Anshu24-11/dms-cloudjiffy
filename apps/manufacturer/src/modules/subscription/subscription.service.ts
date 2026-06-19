import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import {
  DealerRepository,
  ManufacturerRepository,
  SubscriptionDealerRepository,
  SubscriptionRepository,
} from '@shareable/database/repository';
import { AddDealersReqDto, ListSubscriptionReqDto } from './dto/req';
import { Logger } from '@shareable/logger';
import * as ExcelJS from 'exceljs';
import { Response } from 'express';
import { In } from 'typeorm';
import {
  DropdownCreatedByListResDto,
  GetDealersByManufacturerResDto,
  GetSubscriptionDetailsResDto,
  SubscriptionListDataDto,
  SubscriptionListResDto,
} from './dto/res';
import { plainToInstance } from 'class-transformer';
import { DealerEntity } from '@shareable/database/entities';
import { WhatsAppService } from '@shareable/modules/whatsapp/whatsapp.service';

@Injectable()
export class SubscriptionService {
  constructor(
    private readonly subscriptionRepo: SubscriptionRepository,
    private readonly manufacturerRepo: ManufacturerRepository,
    private readonly dealerRepo: DealerRepository,
    private readonly subscriptionDealerRepo: SubscriptionDealerRepository,
    private readonly whatsappService: WhatsAppService,
  ) {}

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

  async dropdownCreatedByList(
    manufacturerCode: string,
  ): Promise<DropdownCreatedByListResDto> {
    try {
      const manufacturer = await this.manufacturerRepo.findOne({
        where: { manufacturerCode },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      const createdByList = await this.subscriptionRepo
        .createQueryBuilder('subscription')
        .where('subscription.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        })
        .select('subscription.createdBy', 'createdBy')
        .andWhere('subscription.createdBy IS NOT NULL')
        .groupBy('subscription.createdBy')
        .getRawMany();

      const createdBy = createdByList.map((r) => r.createdBy);
      return { createdBy };
    } catch (error) {
      Logger.error(error.message, error.stack);
      throw new BadRequestException(error.message);
    }
  }

  async findAllByManufacturer(
    manufacturerCode: string,
    query: ListSubscriptionReqDto,
  ): Promise<SubscriptionListResDto> {
    try {
      const {
        search,
        createdBy,
        startDate,
        endDate,
        sortBy = 'createdAt',
        sortOrder = 'DESC',
        page = 1,
        limit = 10,
      } = query;

      // Validate date formats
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

      const manufacturer = await this.manufacturerRepo.findOne({
        where: { manufacturerCode },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      const queryBuilder =
        this.subscriptionRepo.createQueryBuilder('subscription');

      // Filter by manufacturer code (from JWT)
      queryBuilder.where('subscription.manufacturerCode = :manufacturerCode', {
        manufacturerCode,
      });

      // Search across subscription code and subscription type
      if (search?.trim()) {
        queryBuilder.andWhere(
          '(LOWER(subscription.subscriptionCode) LIKE LOWER(:search) OR LOWER(subscription.subscriptionType) LIKE LOWER(:search))',
          { search: `%${search.trim()}%` },
        );
      }

      // Filter by createdBy
      if (
        createdBy &&
        createdBy?.length > 0 &&
        createdBy !== 'undefined' &&
        createdBy !== 'null'
      ) {
        queryBuilder.andWhere('subscription.createdBy = :createdBy', {
          createdBy,
        });
      }

      // Filter by Date Range (on createdAt)
      if (startDate || endDate) {
        if (startDate && endDate) {
          const formattedStartDate = `${startDate} 00:00:00`;
          const formattedEndDate = `${endDate} 23:59:59`;
          queryBuilder.andWhere(
            'subscription.createdAt BETWEEN :startDate AND :endDate',
            { startDate: formattedStartDate, endDate: formattedEndDate },
          );
        } else if (startDate) {
          const formattedStartDate = `${startDate} 00:00:00`;
          queryBuilder.andWhere('subscription.createdAt >= :startDate', {
            startDate: formattedStartDate,
          });
        } else if (endDate) {
          const formattedEndDate = `${endDate} 23:59:59`;
          queryBuilder.andWhere('subscription.createdAt <= :endDate', {
            endDate: formattedEndDate,
          });
        }
      }

      // Sorting
      queryBuilder.orderBy(`subscription.${sortBy}`, sortOrder);

      // Pagination
      queryBuilder.skip((page - 1) * limit).take(limit);

      // Execute query with count
      const [subscriptions, total] = await queryBuilder.getManyAndCount();

      return {
        isError: false,
        message: 'List of subscriptions fetched successfully',
        data: plainToInstance(SubscriptionListDataDto, subscriptions, {
          excludeExtraneousValues: true,
        }),
        meta: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      Logger.error(error.message, error.stack);
      if (error instanceof UnprocessableEntityException) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }

  async exportSubscriptions(manufacturerCode: string, res: Response) {
    try {
      const manufacturer = await this.manufacturerRepo.findOne({
        where: { manufacturerCode },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }
      const queryBuilder =
        this.subscriptionRepo.createQueryBuilder('subscription');

      // Filter by manufacturer code
      queryBuilder.where('subscription.manufacturerCode = :manufacturerCode', {
        manufacturerCode,
      });

      queryBuilder.select([
        'subscription.SUBS_CODE AS subscriptionCode',
        'subscription.ALLOW_DLRSNO AS numberOfDealers',
        'subscription.SUBS_TYPE AS subscriptionType',
        'subscription.START_DATE AS startDate',
        'subscription.END_DATE AS endDate',
        'subscription.INVC_NMBR AS invoiceNumber',
        'subscription.INVC_DATE AS invoiceDate',
        'subscription.IS_ACTIVE AS isActive',
        'subscription.CREATED_AT AS createdAt',
        'subscription.CREATED_BY AS createdBy',
      ]);

      // Order by subscription code ascending
      queryBuilder.orderBy('subscription.createdAt', 'DESC');

      const subscriptions = await queryBuilder.getRawMany();

      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('My Subscriptions');

      worksheet.columns = [
        { header: 'SR. NO.', key: 'srNo', width: 10 },
        { header: 'CODE', key: 'subscriptionCode', width: 15 },
        { header: 'NO. OF DEALER', key: 'numberOfDealers', width: 15 },
        { header: 'SUBSCRIPTION TYPE', key: 'subscriptionType', width: 20 },
        { header: 'START DATE', key: 'startDate', width: 15 },
        { header: 'END DATE', key: 'endDate', width: 15 },
        { header: 'INVOICE NO.', key: 'invoiceNumber', width: 15 },
        { header: 'INVOICE DATE', key: 'invoiceDate', width: 15 },
        { header: 'CREATED AT', key: 'createdAt', width: 15 },
        { header: 'CREATED BY', key: 'createdBy', width: 15 },
        { header: 'STATUS', key: 'status', width: 12 },
      ];

      subscriptions.forEach((sub, index) => {
        worksheet.addRow({
          srNo: index + 1,
          subscriptionCode: sub.subscriptionCode,
          numberOfDealers: sub.numberOfDealers ?? 0,
          subscriptionType: sub.subscriptionType,
          startDate: sub.startDate
            ? new Date(sub.startDate as string).toISOString().split('T')[0]
            : '-',
          endDate: sub.endDate
            ? new Date(sub.endDate as string).toISOString().split('T')[0]
            : '-',
          invoiceNumber: sub.invoiceNumber || 'Free',
          invoiceDate: sub.invoiceDate
            ? new Date(sub.invoiceDate as string).toISOString().split('T')[0]
            : '-',
          createdAt: sub.createdAt
            ? new Date(sub.createdAt as string).toISOString().split('T')[0]
            : '-',
          createdBy: sub.createdBy ?? '-',
          status: sub.isActive ? 'Active' : 'Inactive',
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      const fileName = `Subscription-List_${new Date()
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
      Logger.error(error.message, error.stack);
      throw new BadRequestException('Failed to export subscriptions');
    }
  }

  // ==================== Detail View APIs ====================

  /**
   * Get subscription details with dealer counts
   */
  async getSubscriptionDetails(
    manufacturerCode: string,
    subscriptionCode: string,
  ): Promise<GetSubscriptionDetailsResDto> {
    try {
      const manufacturer = await this.manufacturerRepo.findOne({
        where: { manufacturerCode },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      const subscription = await this.subscriptionRepo.findOne({
        where: { subscriptionCode, manufacturerCode },
      });

      if (!subscription) {
        throw new NotFoundException('Subscription not found');
      }

      let dealers: DealerEntity[] = [];
      if (subscription?.dealerCodes && subscription.dealerCodes.length !== 0) {
        dealers = await this.dealerRepo.find({
          where: { dealerCode: In(subscription?.dealerCodes) },
        });
      }

      // Get active/inactive status from subscription_dealer table
      const subsDealers = await this.subscriptionDealerRepo.find({
        where: { subscriptionCode, manufacturerCode },
        select: ['dealerCode', 'isActiveInSubscription'],
      });
      const subsDealerMap = new Map(
        subsDealers.map((sd) => [sd.dealerCode, sd.isActiveInSubscription]),
      );

      return {
        subscriptionCode: subscription.subscriptionCode,
        allowedDealersNumber: subscription.allowedDealersNumber,
        activeDealerCount: subsDealers.filter((sd) => sd.isActiveInSubscription)
          .length,
        inactiveDealerCount: subsDealers.filter(
          (sd) => !sd.isActiveInSubscription,
        ).length,
        startDate: subscription.startDate,
        endDate: subscription.endDate,
        dealers: dealers.map((dealer) => ({
          dealerCode: dealer.dealerCode,
          dealerName: dealer.dealerName,
          gstNumber: dealer.gstNumber,
          mobileNumber: dealer.mobileNumber,
          contactPerson: dealer.contactPerson,
          whatsappNumber: dealer.whatsappNumber,
          email: dealer.email,
          isActive: subsDealerMap.get(dealer.dealerCode) ?? false,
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

  /**
   * Add multiple dealers to subscription
   */
  async addDealersToSubscription(
    manufacturerCode: string,
    subscriptionCode: string,
    dto: AddDealersReqDto,
  ): Promise<void> {
    try {
      // Verify subscription exists and belongs to manufacturer
      const subscription = await this.subscriptionRepo.findOne({
        where: { subscriptionCode, manufacturerCode },
      });

      if (!subscription) {
        throw new NotFoundException('Subscription not found');
      }

      // Empty array → clear all dealers
      if (dto?.dealerCodes?.length === 0) {
        subscription.dealerCodes = null;

        await Promise.all([
          this.subscriptionRepo.save(subscription),
          this.subscriptionDealerRepo.delete({
            subscriptionCode,
            manufacturerCode,
          }),
        ]);

        return;
      }

      // Non-empty array → sync dealers (add-only)

      // Fetch dealers, manufacturer, and existing subscription-dealer rows in parallel
      const [dealers, manufacturer, existingSubsDealers] = await Promise.all([
        this.dealerRepo.find({
          where: { dealerCode: In(dto.dealerCodes) },
          select: ['dealerCode'],
        }),
        this.manufacturerRepo.findOne({
          where: { manufacturerCode },
          select: ['dealerCodes'],
        }),
        this.subscriptionDealerRepo.find({
          where: { subscriptionCode, manufacturerCode },
          select: ['dealerCode'],
        }),
      ]);

      // Validate all dealer codes exist
      if (dealers?.length !== dto.dealerCodes.length) {
        const foundCodes = new Set(dealers.map((d) => d.dealerCode));
        const invalidCodes = dto.dealerCodes.filter(
          (code) => !foundCodes.has(code),
        );
        throw new BadRequestException(
          `Invalid dealer codes: ${invalidCodes.join(', ')}. This dealer code does not exist in the system.`,
        );
      }

      // Verify dealers belong to this manufacturer
      if (manufacturer?.dealerCodes) {
        const manufacturerDealerSet = new Set(manufacturer.dealerCodes);
        const invalidDealers = dto.dealerCodes.filter(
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
      const incomingDlrCodeSet = new Set(dto.dealerCodes);

      const dlrCodesToInsert = dto.dealerCodes.filter(
        (code) => !existingDlrCodeSet.has(code),
      );
      const dlrCodesToRemove = [...existingDlrCodeSet].filter(
        (code) => !incomingDlrCodeSet.has(code),
      );

      // Sync subscription.dealerCodes, insert new, and remove stale rows — all in parallel
      subscription.dealerCodes = dto.dealerCodes;

      await Promise.all([
        this.subscriptionRepo.save(subscription),
        dlrCodesToInsert.length > 0
          ? this.subscriptionDealerRepo.save(
              dlrCodesToInsert.map((dealerCode) =>
                this.subscriptionDealerRepo.create({
                  subscriptionCode,
                  manufacturerCode,
                  dealerCode,
                  isActiveInSubscription: false,
                }),
              ),
            )
          : Promise.resolve(),
        dlrCodesToRemove.length > 0
          ? this.subscriptionDealerRepo.delete({
              subscriptionCode,
              manufacturerCode,
              dealerCode: In(dlrCodesToRemove),
            })
          : Promise.resolve(),
      ]);
    } catch (error) {
      Logger.error(error.message, error.stack);
      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      ) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }

  /**
   * Remove dealer from subscription
   */
  async removeDealerFromSubscription(
    manufacturerCode: string,
    subscriptionCode: string,
    dealerCode: string,
  ): Promise<void> {
    try {
      // Verify subscription exists and belongs to manufacturer
      const subscription = await this.subscriptionRepo.findOne({
        where: { subscriptionCode, manufacturerCode },
      });

      if (!subscription) {
        throw new NotFoundException('Subscription not found');
      }

      if (
        subscription.dealerCodes &&
        subscription.dealerCodes.includes(dealerCode)
      ) {
        subscription.dealerCodes = subscription.dealerCodes.filter(
          (code) => code !== dealerCode,
        );

        await this.subscriptionRepo.save(subscription);
      }

      await this.subscriptionDealerRepo.delete({
        subscriptionCode,
        manufacturerCode,
        dealerCode,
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

  /**
   * Toggle dealer status within subscription (activate/deactivate)
   */
  async toggleDealerStatus(
    manufacturerCode: string,
    subscriptionCode: string,
    dealerCode: string,
  ): Promise<void> {
    try {
      // Verify subscription exists and belongs to manufacturer
      const subscription = await this.subscriptionRepo.findOne({
        where: { subscriptionCode, manufacturerCode },
      });

      if (!subscription) {
        throw new NotFoundException('Subscription not found');
      }

      // Find the subscription-dealer record
      const subscriptionDealer = await this.subscriptionDealerRepo.findOne({
        where: { subscriptionCode, manufacturerCode, dealerCode },
      });

      if (!subscriptionDealer) {
        throw new NotFoundException(
          'Dealer not found in this subscription dealer list. Please remove dealer from subscription and add dealer into subscription again to try again.',
        );
      }

      // If trying to activate, check max active dealers limit
      if (!subscriptionDealer.isActiveInSubscription) {
        const activeDealerCount = await this.subscriptionDealerRepo.count({
          where: {
            subscriptionCode,
            manufacturerCode,
            isActiveInSubscription: true,
          },
        });

        if (activeDealerCount >= Number(subscription.allowedDealersNumber)) {
          throw new BadRequestException(
            `Max active dealers limit (${subscription.allowedDealersNumber}) reached. Please inactive some dealers to activate this dealer.`,
          );
        }
      }

      // Toggle the status
      subscriptionDealer.isActiveInSubscription =
        !subscriptionDealer.isActiveInSubscription;
      await this.subscriptionDealerRepo.save(subscriptionDealer);

      // send WhatsApp only when dealer is ACTIVATED
      if (subscriptionDealer.isActiveInSubscription) {
        const [dealer, manufacturer] = await Promise.all([
          this.dealerRepo.findOne({ where: { dealerCode } }),
          this.manufacturerRepo.findOne({ where: { manufacturerCode } }),
        ]);

        const today = new Date();
        const formattedDate = [
          today.getDate().toString().padStart(2, '0'),
          (today.getMonth() + 1).toString().padStart(2, '0'),
          today.getFullYear(),
        ].join('-');

        if (dealer?.whatsappNumber && dealer?.whatsappNumber?.trim() !== '') {
          this.whatsappService
            .sendSubscriptionAllottedToDealerAndManufacturer(
              dealer.whatsappNumber,
              {
                contactPerson: dealer?.contactPerson || '',
                email: dealer?.email || '',
                manufacturerOrDealerName: manufacturer?.manufacturerName || '',
                subscriptionType: subscription?.subscriptionType,
                allotmentDate: formattedDate,
              },
            )
            .catch((err) => {
              Logger.error(
                `Failed to send WhatsApp for Dealer allotted to subscription to dealer ${dealerCode}: ${
                  err?.response?.data?.error?.message || err.message
                }`,
                err?.stack,
                'SubscriptionService.toggleDealerStatus',
              );
            });
        }

        if (
          manufacturer?.whatsappNumber &&
          manufacturer?.whatsappNumber?.trim() !== ''
        ) {
          this.whatsappService
            .sendSubscriptionAllottedToDealerAndManufacturer(
              manufacturer.whatsappNumber,
              {
                contactPerson: manufacturer?.contactPerson || '',
                email: dealer?.email || '',
                manufacturerOrDealerName: dealer?.dealerName || '',
                subscriptionType: subscription?.subscriptionType,
                allotmentDate: formattedDate,
              },
            )
            .catch((err) => {
              Logger.error(
                `Failed to send WhatsApp for Dealer allotted to subscription to manufacturer  ${manufacturerCode}: ${
                  err?.response?.data?.error?.message || err.message
                }`,
                err?.stack,
                'SubscriptionService.toggleDealerStatus',
              );
            });
        }
      }

      return;
    } catch (error) {
      Logger.error(error.message, error.stack);
      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      ) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }
}
