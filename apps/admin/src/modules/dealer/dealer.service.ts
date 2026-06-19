import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  BulkDeleteReqDto,
  CreateDealerReqDto,
  ListDealerReqDto,
  ListManufacturerReqDto,
  ManageManufacturerReqDto,
  ToggleStatusReqDto,
  UpdateDealerReqDto,
} from './dto/req';
import {
  CreateDealerResDto,
  GetDealerDetailsResDto,
  GetDealerResDto,
  ManageManufacturerResDto,
  UpdateDealerResDto,
  UpdateDealerStatusResDto,
  GetBillingPartyResDto,
} from './dto/res';
import {
  BillingPartyRepository,
  DealerRepository,
  DealerRequestRepository,
  ManufacturerRepository,
  SubscriptionRepository,
} from '@shareable/database/repository';
import { EmailService } from '@shareable/modules/email';
import { renderTemplate } from '../../mail/admin-email-template.utility';
import { In, Like } from 'typeorm';
import { Workbook } from 'exceljs';
import { Response } from 'express';
import { ManufacturerEntity } from '@shareable/database/entities';
import { DealerStatusEnum } from '@shareable/enum';

@Injectable()
export class DealerService {
  constructor(
    private readonly dealerRepository: DealerRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly billingPartyRepository: BillingPartyRepository,
    private readonly subscriptionRepository: SubscriptionRepository,
    private readonly emailService: EmailService,
    private readonly configService: ConfigService,
    private readonly dealerRequestRepository: DealerRequestRepository,
  ) {}

  async addDealer(
    dto: CreateDealerReqDto,
    createdBy: string,
  ): Promise<CreateDealerResDto> {
    try {
      await this.checkUniqueness(dto);
      this.validateWhatsappNumbers(dto);

      dto.gstNumber = dto.gstNumber?.trim() === '' ? null : dto.gstNumber;

      let manufacturer: ManufacturerEntity | null = null;
      if (
        dto.manufacturerCode &&
        dto.manufacturerCode?.length > 0 &&
        dto.manufacturerCode !== 'undefined' &&
        dto.manufacturerCode !== 'null'
      ) {
        manufacturer = await this.manufacturerRepository.findOne({
          where: { manufacturerCode: dto.manufacturerCode },
        });

        if (!manufacturer) {
          throw new NotFoundException(
            `Manufacturer with code ${dto.manufacturerCode} not found`,
          );
        }
      }

      const dealerCode = await this.generateDealerCode(dto?.dealerName);

      const dealer = this.dealerRepository.create({
        dealerCode,
        ...dto,
        createdBy: createdBy,
      });

      const savedDealer = await this.dealerRepository.save(dealer);

      // ADD ENTRY IN DEALER_REQUEST TABLE IF MANUFACTURER PROVIDED
      if (manufacturer) {
        const dealerRequest = this.dealerRequestRepository.create({
          dealer: { dealerCode: savedDealer.dealerCode }, // relation
          manufacturer: { manufacturerCode: dto.manufacturerCode }, // relation
          status: DealerStatusEnum.PENDING,
          requestDate: new Date(),
        });

        await this.dealerRequestRepository.save(dealerRequest);
      }

      const loginUrl = this.configService.get<string>(
        'passwordReset.dealerFrontendUrl',
      );

      const html = await renderTemplate('dealer-credentials', {
        dealerName: savedDealer.dealerName,
        email: savedDealer.email,
        password: dto.password,
        loginUrl,
      });

      await this.emailService.sendMail({
        to: savedDealer.email,
        subject: 'Your DMS Account Credentials',
        html,
      });

      return savedDealer;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async findAll(query: ListDealerReqDto) {
    try {
      const {
        search,
        isActive,
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'DESC',
        createdBy,
        startDate,
        endDate,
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

      const queryBuilder = this.dealerRepository.createQueryBuilder('dealer');

      // Select all fields except password
      queryBuilder.select([
        'dealer.dealerCode',
        'dealer.dealerName',
        'dealer.gstNumber',
        'dealer.address',
        'dealer.mobileNumber',
        'dealer.contactPerson',
        'dealer.whatsappNumber',
        'dealer.email',
        'dealer.isActive',
        'dealer.createdBy',
        'dealer.createdAt',
      ]);

      // Search across all fields
      if (
        search &&
        search?.length > 0 &&
        search !== 'undefined' &&
        search !== 'null'
      ) {
        queryBuilder.andWhere(
          '(LOWER(dealer.dealerName) LIKE LOWER(:search) OR LOWER(dealer.dealerCode) LIKE LOWER(:search) OR LOWER(dealer.gstNumber) LIKE LOWER(:search) OR LOWER(dealer.address) LIKE LOWER(:search) OR LOWER(dealer.mobileNumber) LIKE LOWER(:search) OR LOWER(dealer.contactPerson) LIKE LOWER(:search) OR LOWER(dealer.whatsappNumber) LIKE LOWER(:search) OR LOWER(dealer.email) LIKE LOWER(:search))',
          { search: `%${search}%` },
        );
      }

      // Filter by createdBy
      if (
        createdBy &&
        createdBy?.length > 0 &&
        createdBy !== 'undefined' &&
        createdBy !== 'null'
      ) {
        const whereMethod = search ? 'andWhere' : 'where';
        queryBuilder[whereMethod]('dealer.createdBy = :createdBy', {
          createdBy,
        });
      }

      // Filter by isActive status
      if (isActive !== undefined && isActive !== null) {
        const whereMethod = search || createdBy ? 'andWhere' : 'where';
        queryBuilder[whereMethod]('dealer.isActive = :isActive', {
          isActive,
        });
      }

      // Filter by Date Range
      if (startDate || endDate) {
        const formattedStartDate = `${startDate} 00:00:00`;
        const formattedEndDate = `${endDate} 23:59:59`;
        const whereMethod = search || createdBy ? 'andWhere' : 'where';
        if (startDate && endDate) {
          queryBuilder[whereMethod](
            'dealer.createdAt BETWEEN :startDate AND :endDate',
            { startDate: formattedStartDate, endDate: formattedEndDate },
          );
        } else if (startDate) {
          queryBuilder[whereMethod]('dealer.createdAt >= :startDate', {
            startDate: formattedStartDate,
          });
        } else if (endDate) {
          queryBuilder[whereMethod]('dealer.createdAt <= :endDate', {
            endDate: formattedEndDate,
          });
        }
      }

      // Sorting
      queryBuilder.orderBy(`dealer.${sortBy}`, sortOrder);

      // Pagination
      queryBuilder.skip((page - 1) * limit).take(limit);

      // Execute query with count
      const [data, total] = await queryBuilder.getManyAndCount();

      return {
        isError: false,
        message: 'List of dealers fetched successfully',
        data,
        meta: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async findOne(code: string): Promise<GetDealerResDto> {
    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode: code },
      });

      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }

      return dealer;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async exportToExcel(res: Response) {
    // Changed res type to Response
    try {
      const dealers = await this.dealerRepository.find({
        order: { createdAt: 'DESC' },
      });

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

      dealers.forEach((dealer, index) => {
        worksheet.addRow({
          srNo: index + 1,
          code: dealer?.dealerCode,
          name: dealer?.dealerName,
          gst: dealer?.gstNumber,
          address: dealer?.address || '-',
          mobile: dealer?.mobileNumber,
          contactPerson: dealer?.contactPerson || '-',
          whatsapp: dealer?.whatsappNumber || '-',
          email: dealer?.email,
          status: dealer?.isActive ? 'ACTIVE' : 'INACTIVE',
          createdAt: dealer?.createdAt
            ? new Date(dealer?.createdAt).toISOString().split('T')[0]
            : '-',
          createdBy: dealer?.createdBy || '-',
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      res.setHeader(
        'Content-Disposition',
        'attachment; filename=' + 'dealers.xlsx',
      );

      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async toggleStatus(
    code: string,
    dto: ToggleStatusReqDto,
  ): Promise<UpdateDealerStatusResDto> {
    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode: code },
      });

      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }

      dealer.isActive = dto.isActive;
      const updatedDealer = await this.dealerRepository.save(dealer);
      return {
        dealerCode: updatedDealer.dealerCode,
        isActive: updatedDealer.isActive,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async update(
    code: string,
    dto: UpdateDealerReqDto,
  ): Promise<UpdateDealerResDto> {
    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode: code },
      });

      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }
      this.validateWhatsappNumbers(dto);
      await this.checkUniqueness(dto, code);

      //   Check if email is changed
      if (dto.email && dto.email !== dealer.email) {
        dealer.isEmailVerified = false;
      }

      const updatedDealer = this.dealerRepository.merge(dealer, dto);

      return await this.dealerRepository.save(updatedDealer);
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async remove(code: string) {
    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode: code },
      });

      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }

      // If dealer is active, do not delete
      if (dealer.isActive) {
        throw new UnprocessableEntityException(
          'Active dealer cannot be deleted',
        );
      }

      // Check manufacturer in dealer table
      const isAssignedInDealer =
        dealer?.manufacturerCodes && dealer.manufacturerCodes.length > 0;

      // Check dealer in manufacturer table
      const isAssignedToManufacturer = await this.manufacturerRepository
        .createQueryBuilder('mnf')
        .where(`CONCAT(',', mnf.dealerCodes, ',') LIKE :dealerCode`, {
          dealerCode: `%,${code},%`,
        })
        .getExists();

      // Check dealer in subscription table
      const isAssignedToSubscription = await this.subscriptionRepository
        .createQueryBuilder('subs')
        .where(`CONCAT(',', subs.dealerCodes, ',') LIKE :dealerCode`, {
          dealerCode: `%,${code},%`,
        })
        .getExists();

      // If inactive but assigned to manufacturer or subscription, do not delete
      if (
        isAssignedToManufacturer ||
        isAssignedToSubscription ||
        isAssignedInDealer
      ) {
        throw new UnprocessableEntityException(
          'Inactive dealer linked to manufacturer or subscription cannot be deleted',
        );
      }

      // Safe to delete
      await this.dealerRepository.remove(dealer);
      return;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async bulkRemove(dto: BulkDeleteReqDto) {
    try {
      const dealers = await this.dealerRepository.find({
        where: { dealerCode: In(dto.codes) },
      });

      if (dealers.length === 0) {
        throw new NotFoundException('No dealers found with the provided codes');
      }

      const cannotDeleteCodes: string[] = [];
      const canDeleteDealers: typeof dealers = [];

      const inactiveDealers = dealers.filter((d) => {
        if (d.isActive) {
          cannotDeleteCodes.push(d.dealerCode);
          return false;
        }
        return true;
      });

      const inactiveDealerCodes = inactiveDealers.map((d) => d.dealerCode);
      const assignedInMnf = new Set<string>();
      const assignedInSubs = new Set<string>();

      if (inactiveDealerCodes.length > 0) {
        const mnfQb = this.manufacturerRepository.createQueryBuilder('mnf');
        const subQb = this.subscriptionRepository.createQueryBuilder('subs');

        const mnfConditions = inactiveDealerCodes
          .map(
            (code) => `(CONCAT(',', mnf.dealerCodes, ',') LIKE '%,${code},%')`,
          )
          .join(' OR ');
        mnfQb.where(mnfConditions);

        const subConditions = inactiveDealerCodes
          .map(
            (code) => `(CONCAT(',', subs.dealerCodes, ',') LIKE '%,${code},%')`,
          )
          .join(' OR ');
        subQb.where(subConditions);

        const [manufacturers, subscriptions] = await Promise.all([
          mnfQb.getMany(),
          subQb.getMany(),
        ]);

        manufacturers.forEach((m) => {
          m.dealerCodes?.forEach((c) => assignedInMnf.add(c));
        });

        subscriptions.forEach((s) => {
          s.dealerCodes?.forEach((c) => assignedInSubs.add(c));
        });
      }

      for (const dealer of inactiveDealers) {
        const isAssignedInDealer =
          dealer.manufacturerCodes && dealer.manufacturerCodes.length > 0;

        if (
          isAssignedInDealer ||
          assignedInMnf.has(dealer.dealerCode) ||
          assignedInSubs.has(dealer.dealerCode)
        ) {
          cannotDeleteCodes.push(dealer.dealerCode);
        } else {
          canDeleteDealers.push(dealer);
        }
      }

      // If any dealers cannot be deleted → throw error
      if (cannotDeleteCodes.length > 0) {
        throw new UnprocessableEntityException(
          `Deletion not allowed. Dealers ${cannotDeleteCodes.join(
            ', ',
          )} are active or linked to manufacturer/subscription.`,
        );
      }

      // Safe to delete
      await this.dealerRepository.remove(canDeleteDealers);
      return;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async getDealerDetails(code: string): Promise<GetDealerDetailsResDto> {
    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode: code },
      });

      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }

      // Count active and inactive manufacturers
      let activeManufacturers = 0;
      let inactiveManufacturers = 0;

      if (dealer?.manufacturerCodes?.length) {
        [activeManufacturers, inactiveManufacturers] = await Promise.all([
          this.manufacturerRepository.count({
            where: {
              manufacturerCode: In(dealer?.manufacturerCodes),
              isActive: true,
            },
          }),
          this.manufacturerRepository.count({
            where: {
              manufacturerCode: In(dealer?.manufacturerCodes),
              isActive: false,
            },
          }),
        ]);
      }

      // Static values for billing parties (TODO: Update when billing party entity is created)
      const activeBillingParties = 1;
      const inactiveBillingParties = 1;

      return {
        dealerName: dealer?.dealerName,
        dealerCode: dealer?.dealerCode,
        address: dealer?.address,
        mobileNumber: dealer?.mobileNumber,
        whatsappNumber: dealer?.whatsappNumber,
        email: dealer?.email,
        activeManufacturers,
        inactiveManufacturers,
        activeBillingParties,
        inactiveBillingParties,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async getManufacturerListForSelection(
    dealerCode: string,
  ): Promise<ManageManufacturerResDto> {
    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode },
      });

      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }

      // Get all manufacturers
      const allManufacturers = await this.manufacturerRepository.find({
        select: ['manufacturerCode', 'manufacturerName'],
      });

      // Get all dealer requests for this dealer
      const dealerRequests = await this.dealerRequestRepository.find({
        where: { dealerCode },
      });

      // Create a map of manufacturer code to request status for quick lookup
      const requestStatusMap = new Map<string, DealerStatusEnum>();
      dealerRequests.forEach((req) => {
        requestStatusMap.set(req.manufacturerCode, req.status);
      });

      const accessibleManufacturers: any[] = [];
      const unaccessedManufacturers: any[] = [];

      // Process each manufacturer
      for (const manufacturer of allManufacturers) {
        const requestStatus = requestStatusMap.get(
          manufacturer.manufacturerCode,
        );
        const manufacturerItem = {
          manufacturerCode: manufacturer.manufacturerCode,
          manufacturerName: manufacturer.manufacturerName,
        };

        if (requestStatus === DealerStatusEnum.APPROVED) {
          // Accessible: approved requests
          accessibleManufacturers.push({
            ...manufacturerItem,
            isApproved: true,
            isPending: false,
            isRejected: false,
            isBlacklisted: false,
            isNotRequested: false,
          });
        }

        if (requestStatus === DealerStatusEnum.PENDING) {
          // Accessible: pending requests
          accessibleManufacturers.push({
            ...manufacturerItem,
            isApproved: false,
            isPending: true,
            isRejected: false,
            isBlacklisted: false,
            isNotRequested: false,
          });
        } else if (requestStatus === DealerStatusEnum.BLACKLISTED) {
          // Unaccessed: blacklisted request
          unaccessedManufacturers.push({
            ...manufacturerItem,
            isApproved: false,
            isPending: false,
            isRejected: false,
            isBlacklisted: true,
            isNotRequested: false,
          });
        } else if (requestStatus === DealerStatusEnum.REJECTED) {
          // Unaccessed: rejected request
          unaccessedManufacturers.push({
            ...manufacturerItem,
            isApproved: false,
            isPending: false,
            isRejected: true,
            isBlacklisted: false,
            isNotRequested: false,
          });
        } else {
          // Unaccessed: no request made
          unaccessedManufacturers.push({
            ...manufacturerItem,
            isApproved: false,
            isPending: false,
            isRejected: false,
            isBlacklisted: false,
            isNotRequested: true,
          });
        }
      }

      return {
        accessibleManufacturers,
        unaccessedManufacturers,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async updateManufacturerAssociations(
    dealerCode: string,
    dto: ManageManufacturerReqDto,
  ) {
    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode },
      });

      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }

      const newManufacturerCodes = dto.manufacturerCodes || [];

      // Validate all manufacturer codes exist before making any changes
      if (newManufacturerCodes.length > 0) {
        const existingManufacturers = await this.manufacturerRepository.find({
          where: { manufacturerCode: In(newManufacturerCodes) },
          select: ['manufacturerCode'],
        });

        const existingCodes = existingManufacturers.map(
          (m) => m.manufacturerCode,
        );
        const invalidCodes = newManufacturerCodes.filter(
          (code) => !existingCodes.includes(code),
        );

        if (invalidCodes.length > 0) {
          throw new NotFoundException(
            `Manufacturers not found: ${invalidCodes.join(', ')}`,
          );
        }
      }

      // Get existing dealer requests for this dealer
      const existingRequests = await this.dealerRequestRepository.find({
        where: { dealerCode },
      });

      const existingRequestMap = new Map<string, any>();
      existingRequests.forEach((req) => {
        existingRequestMap.set(req.manufacturerCode, req);
      });

      // Find manufacturers to add (in new list but not in existing requests)
      const toAdd = newManufacturerCodes.filter(
        (code) => !existingRequestMap.has(code),
      );

      // Find manufacturers to update (in existing requests)
      const toUpdate = newManufacturerCodes.filter(
        (code) =>
          existingRequestMap.get(code)?.status === DealerStatusEnum.REJECTED,
      );

      // Find manufacturers to remove (in existing requests but not in new list)
      const toRemove = existingRequests
        .filter((req) => !newManufacturerCodes.includes(req.manufacturerCode))
        .map((req) => req.manufacturerCode);

      // Create new dealer requests for added manufacturers
      if (toAdd.length > 0) {
        const newRequests = toAdd.map((manufacturerCode) => {
          return this.dealerRequestRepository.create({
            dealerCode,
            manufacturerCode,
            status: DealerStatusEnum.PENDING,
            requestDate: new Date(),
          });
        });
        await this.dealerRequestRepository.save(newRequests);
      }

      //Update the existing dealer requests for the manufacturer
      if (toUpdate.length > 0) {
        for (const manufacturerCode of toUpdate) {
          const existingRequest = existingRequestMap.get(manufacturerCode);
          if (existingRequest) {
            existingRequest.status = DealerStatusEnum.PENDING;
            existingRequest.requestDate = new Date();
            await this.dealerRequestRepository.save(existingRequest);
          }
        }
      }

      // Remove dealer requests for removed manufacturers
      if (toRemove.length > 0) {
        const requestsToRemove = existingRequests.filter((req) =>
          toRemove.includes(req.manufacturerCode),
        );

        const approvedCodes = requestsToRemove
          .filter((req) => req.status === DealerStatusEnum.APPROVED)
          .map((req) => req.manufacturerCode);

        if (approvedCodes.length > 0) {
          throw new ConflictException(
            `Cannot unassign approved manufacturer associations: ${approvedCodes.join(', ')}`,
          );
        }

        const pendingToRemove = requestsToRemove
          .filter((req) => req.status === DealerStatusEnum.PENDING)
          .map((req) => req.manufacturerCode);

        if (pendingToRemove.length > 0) {
          await this.dealerRequestRepository.delete({
            dealerCode,
            manufacturerCode: In(pendingToRemove),
          });
        }
      }

      // Update dealer's manufacturerCodes to match approved requests only
      const approvedRequests = await this.dealerRequestRepository.find({
        where: {
          dealerCode,
          manufacturerCode: In(newManufacturerCodes),
          status: DealerStatusEnum.APPROVED,
        },
      });
      const approvedManufacturerCodes = approvedRequests.map(
        (req) => req.manufacturerCode,
      );

      // check if dealer contain the manufacturer code or not if yes do nothing if not add the manufacturer code in dealer
      if (dealer.manufacturerCodes) {
        dealer.manufacturerCodes = dealer.manufacturerCodes.filter((code) =>
          approvedManufacturerCodes.includes(code),
        );
      }

      // check one by another approvedManufacturerCodes that it contain the dealerCode or not if not then add the dealer code in manufacturer
      for (const manufacturerCode of approvedManufacturerCodes) {
        const manufacturer = await this.manufacturerRepository.findOne({
          where: { manufacturerCode },
        });
        if (manufacturer) {
          if (!manufacturer.dealerCodes?.includes(dealerCode)) {
            manufacturer.dealerCodes = manufacturer.dealerCodes
              ? [...manufacturer.dealerCodes, dealerCode]
              : [dealerCode];
            await this.manufacturerRepository.save(manufacturer);
          }
        }
      }

      dealer.manufacturerCodes = approvedManufacturerCodes;
      await this.dealerRepository.save(dealer);

      return;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async listDealerManufacturers(
    dealerCode: string,
    dto: ListManufacturerReqDto,
  ) {
    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode },
      });

      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }

      // Get approved manufacturer codes from dealer
      const approvedManufacturerCodes = dealer.manufacturerCodes || [];

      // Get pending manufacturer codes from dealer requests
      const pendingRequests = await this.dealerRequestRepository.find({
        where: { dealerCode, status: DealerStatusEnum.PENDING },
        select: ['manufacturerCode'],
      });

      const pendingManufacturerCodes = pendingRequests.map(
        (req) => req.manufacturerCode,
      );

      // Combine all manufacturer codes
      const allManufacturerCodes = [
        ...new Set([...approvedManufacturerCodes, ...pendingManufacturerCodes]),
      ];

      if (allManufacturerCodes.length === 0) {
        return {
          isError: false,
          message: 'List of manufacturers fetched successfully for this dealer',
          data: [],
          meta: {
            total: 0,
            page: dto.page,
            limit: dto.limit,
            totalPages: 0,
          },
        };
      }

      // Create status map
      const statusMap = new Map<string, DealerStatusEnum>();
      approvedManufacturerCodes.forEach((code) => {
        statusMap.set(code, DealerStatusEnum.APPROVED);
      });
      pendingManufacturerCodes.forEach((code) => {
        statusMap.set(code, DealerStatusEnum.PENDING);
      });

      const {
        search,
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'DESC',
      } = dto;

      const queryBuilder = this.manufacturerRepository
        .createQueryBuilder('manufacturer')
        .select([
          'manufacturer.manufacturerCode',
          'manufacturer.manufacturerName',
          'manufacturer.gstNumber',
          'manufacturer.address',
          'manufacturer.mobileNumber',
          'manufacturer.contactPerson',
          'manufacturer.whatsappNumber',
          'manufacturer.email',
          'manufacturer.isActive',
          'manufacturer.createdBy',
          'manufacturer.createdAt',
          'manufacturer.updatedAt',
        ])
        .where('manufacturer.manufacturerCode IN (:...codes)', {
          codes: allManufacturerCodes,
        });

      // Search by manufacturer code or name
      if (search && search.trim() !== '') {
        queryBuilder.andWhere(
          '(manufacturer.manufacturerCode LIKE :search OR manufacturer.manufacturerName LIKE :search)',
          { search: `%${search}%` },
        );
      }

      // Sorting
      queryBuilder.orderBy(`manufacturer.${sortBy}`, sortOrder);

      // Pagination
      queryBuilder.skip((page - 1) * limit).take(limit);

      // Execute query with count
      const [manufacturers, total] = await queryBuilder.getManyAndCount();

      // Attach request status to each manufacturer
      const data = manufacturers.map((manufacturer) => ({
        ...manufacturer,
        requestStatus: statusMap.get(manufacturer.manufacturerCode) || null,
      }));

      return {
        isError: false,
        message: 'List of manufacturers fetched successfully for this dealer',
        data,
        meta: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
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

  async listBillingParties(
    dealerCode: string,
  ): Promise<GetBillingPartyResDto[]> {
    const dealerExistsInDealerTable = await this.dealerRepository.exists({
      where: { dealerCode },
    });

    if (!dealerExistsInDealerTable) {
      throw new NotFoundException('Dealer not found in Dealer Records');
    }

    const billingParties = await this.billingPartyRepository
      .createQueryBuilder('bp')
      .leftJoinAndSelect('bp.approvals', 'approval')
      .leftJoinAndSelect('approval.manufacturer', 'manufacturer')
      .where('bp.dealerCode = :dealerCode', { dealerCode })
      .getMany();

    const data = billingParties.map((bp) => ({
      dealerCode: bp.dealerCode,
      partyName: bp.partyName,
      gstNumber: bp.gstNumber,
      mobileNumber: bp.mobileNumber,
      email: bp.email,
      isActive: bp.isActive,
      approvals:
        bp.approvals?.map((approval) => ({
          manufacturerName: approval.manufacturer?.manufacturerName,
          approvalStatus: approval.approvalStatus,
        })) ?? [],
    }));

    return data;
  }
}
