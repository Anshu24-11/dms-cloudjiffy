import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Response } from 'express';
import { Workbook } from 'exceljs';
import {
  DealerRepository,
  SubscriptionRepository,
  ManufacturerRepository,
  OrderConfigRepository,
  DealerRequestRepository,
} from '@shareable/database/repository';
import { EmailService } from '@shareable/modules/email';
import { renderTemplate } from '../../mail/admin-email-template.utility';
import {
  CreateManufacturerReqDto,
  UpdateManufacturerReqDto,
  ListManufacturerReqDto,
  ToggleStatusReqDto,
  BulkDeleteReqDto,
  ListDealerReqDto,
  ManageDealerReqDto,
} from './dto/req';
import { Like, In } from 'typeorm';
import {
  CreateManufacturerResDto,
  GetManufacturerDetailsResDto,
  GetManufacturerResDto,
  ManageDealerResDto,
  UpdateManufacturerResDto,
  UpdateStatusResDto,
} from './dto/res';
import { GetOrderConfigResDto } from './dto/res/get-order-config.res.dto';
import { UpsertOrderConfigReqDto } from './dto/req/upsert-order-config.req.dto';
import { DealerStatusEnum } from '@shareable/enum';

@Injectable()
export class ManufacturerService {
  constructor(
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly subscriptionRepository: SubscriptionRepository,
    private readonly dealerRepository: DealerRepository,
    private readonly orderConfigRepository: OrderConfigRepository,
    private readonly emailService: EmailService,
    private readonly configService: ConfigService,
    private readonly dealerRequestRepository: DealerRequestRepository,
  ) {}

  async exportToExcel(res: Response) {
    // Changed res type to Response
    try {
      const manufacturers = await this.manufacturerRepository.find({
        order: { createdAt: 'DESC' },
      });

      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Manufacturers');

      worksheet.columns = [
        { header: 'SR. NO.', key: 'srNo', width: 10 },
        { header: 'CODE', key: 'code', width: 20 },
        { header: 'MANUFACTURER NAME', key: 'name', width: 30 },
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

      manufacturers.forEach((m, index) => {
        worksheet.addRow({
          srNo: index + 1,
          code: m.manufacturerCode,
          name: m.manufacturerName,
          gst: m.gstNumber,
          address: m.address || '-',
          mobile: m.mobileNumber,
          contactPerson: m.contactPerson || '-',
          whatsapp: m.whatsappNumber || '-',
          email: m.email,
          status: m.isActive ? 'ACTIVE' : 'INACTIVE',
          createdAt: m.createdAt
            ? new Date(m.createdAt).toISOString().split('T')[0]
            : '-',
          createdBy: m.createdBy || '-',
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      res.setHeader(
        'Content-Disposition',
        'attachment; filename=' + 'manufacturers.xlsx',
      );

      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  private async generateManufacturerCode(name: string): Promise<string> {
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
    const lastManufacturer = await this.manufacturerRepository.findOne({
      where: { manufacturerCode: Like(`${prefix}%`) },
      order: { manufacturerCode: 'DESC' },
    });

    let counter = 1;
    if (lastManufacturer) {
      const lastCode = lastManufacturer.manufacturerCode;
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
    dto: CreateManufacturerReqDto | UpdateManufacturerReqDto,
    currentCode?: string,
  ) {
    // Manufacturer Checks
    const manConditions: any[] = [];
    if (dto?.email) manConditions.push({ email: dto?.email });

    if (dto?.mobileNumber)
      manConditions.push({ mobileNumber: dto?.mobileNumber });

    if (dto?.whatsappNumber)
      manConditions.push({ whatsappNumber: dto?.whatsappNumber });

    if (dto?.gstNumber && dto?.gstNumber?.trim() !== '') {
      if (dto?.gstNumber !== 'URP') {
        manConditions.push({ gstNumber: dto?.gstNumber });
      }
    }

    if (manConditions && manConditions?.length > 0) {
      const existingMan = await this.manufacturerRepository.findOne({
        where: manConditions,
      });

      if (existingMan && existingMan.manufacturerCode !== currentCode) {
        if (dto?.email && existingMan.email === dto?.email)
          throw new ConflictException(
            'Manufacturer with this email already exists',
          );

        if (dto?.gstNumber && dto?.gstNumber?.trim() !== '') {
          if (
            dto?.gstNumber !== 'URP' &&
            existingMan.gstNumber === dto?.gstNumber
          )
            throw new ConflictException(
              'Manufacturer with this GST number already exists',
            );
        }

        if (
          dto?.whatsappNumber &&
          existingMan.whatsappNumber === dto?.whatsappNumber
        )
          throw new ConflictException(
            'Manufacturer with this Whatsapp number already exists',
          );

        if (dto?.mobileNumber && existingMan.mobileNumber === dto?.mobileNumber)
          throw new ConflictException(
            'Manufacturer with this mobile number already exists',
          );
      }
    }
  }

  private validateWhatsappNumbers(
    dto: CreateManufacturerReqDto | UpdateManufacturerReqDto,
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

  async create(
    dto: CreateManufacturerReqDto,
    createdBy: string,
  ): Promise<CreateManufacturerResDto> {
    try {
      this.validateWhatsappNumbers(dto);
      await this.checkUniqueness(dto);
      dto.gstNumber = dto.gstNumber?.trim() === '' ? null : dto.gstNumber;

      const manufacturer = this.manufacturerRepository.create({
        manufacturerCode: await this.generateManufacturerCode(
          dto?.manufacturerName,
        ), // Added await
        ...dto,
        createdBy: createdBy,
      });

      const savedManufacturer =
        await this.manufacturerRepository.save(manufacturer);

      const DEFAULT_ORDER_CONFIG = {
        itemName: { label: 'Item Name', isActive: true },
        quantity: { label: 'Quantity', isActive: true },
        rate: { label: 'Rate', isActive: true },
        party: { label: 'Party', isActive: true },
        company: { label: 'Company', isActive: true },
        orderRefNo: { label: 'Order Ref No', isActive: false },
        partyGroup: { label: 'Party Group', isActive: false },
        address: { label: 'Address', isActive: false },
        lotNo: { label: 'Lot No', isActive: false },
        grade: { label: 'Grade', isActive: false },
        subGrade: { label: 'Sub Grade', isActive: false },
        pieceBox: { label: 'Pieces Box', isActive: false },
        copsCheese: { label: 'Cops Cheese', isActive: false },
        remark: { label: 'Remark', isActive: false },
        design: { label: 'Design', isActive: false },
        colour: { label: 'Colour', isActive: false },
        shade: { label: 'Shade', isActive: false },
        ends: { label: 'Ends', isActive: false },
        width: { label: 'Width', isActive: false },
        length: { label: 'Length', isActive: false },
      };

      await this.orderConfigRepository.save(
        this.orderConfigRepository.create({
          ...DEFAULT_ORDER_CONFIG,
          manufacturerCode: savedManufacturer.manufacturerCode,
          createdBy: createdBy,
        }),
      );
      const loginUrl = this.configService.get<string>(
        'passwordReset.manufacturerFrontendUrl',
      );

      const html = await renderTemplate('manufacturer-credentials', {
        manufacturerName: savedManufacturer.manufacturerName,
        email: savedManufacturer.email,
        password: dto.password,
        loginUrl,
      });

      await this.emailService.sendMail({
        to: savedManufacturer.email,
        subject: 'Your DMS Account Credentials',
        html,
      });

      return savedManufacturer;
    } catch (error) {
      console.log(error); // Kept console.log for now
      throw error;
    }
  }

  async findAll(query: ListManufacturerReqDto) {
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

      const queryBuilder =
        this.manufacturerRepository.createQueryBuilder('manufacturer');

      // Select all fields except password
      queryBuilder.select([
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
      ]);

      // Search across all manufacturer fields
      if (
        search &&
        search?.length > 0 &&
        search !== 'undefined' &&
        search !== 'null'
      ) {
        const searchableFields = [
          'manufacturerName',
          'manufacturerCode',
          'gstNumber',
          'address',
          'mobileNumber',
          'contactPerson',
          'whatsappNumber',
          'email',
        ];
        const whereClauses = searchableFields
          .map((field) => `LOWER(manufacturer.${field}) LIKE LOWER(:search)`)
          .join(' OR ');
        queryBuilder.andWhere(`(${whereClauses})`, { search: `%${search}%` });
      }

      // Filter by createdBy
      if (
        createdBy &&
        createdBy?.length > 0 &&
        createdBy !== 'undefined' &&
        createdBy !== 'null'
      ) {
        const whereMethod = search ? 'andWhere' : 'where';
        queryBuilder[whereMethod]('manufacturer.createdBy = :createdBy', {
          createdBy,
        });
      }

      // Filter by isActive status
      if (isActive !== undefined && isActive !== null) {
        const whereMethod = search || createdBy ? 'andWhere' : 'where';
        queryBuilder[whereMethod]('manufacturer.isActive = :isActive', {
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
            'manufacturer.createdAt BETWEEN :startDate AND :endDate',
            { startDate: formattedStartDate, endDate: formattedEndDate },
          );
        } else if (startDate) {
          queryBuilder[whereMethod]('manufacturer.createdAt >= :startDate', {
            startDate: formattedStartDate,
          });
        } else if (endDate) {
          queryBuilder[whereMethod]('manufacturer.createdAt <= :endDate', {
            endDate: formattedEndDate,
          });
        }
      }

      // Sorting
      queryBuilder.orderBy(`manufacturer.${sortBy}`, sortOrder);

      // Pagination
      queryBuilder.skip((page - 1) * limit).take(limit);

      // Execute query with count
      const [data, total] = await queryBuilder.getManyAndCount();

      return {
        isError: false,
        message: 'List of manufacturers fetched successfully',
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

  async findOne(code: string): Promise<GetManufacturerResDto> {
    try {
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode: code },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      return manufacturer;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async update(
    code: string,
    dto: UpdateManufacturerReqDto,
  ): Promise<UpdateManufacturerResDto> {
    try {
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode: code },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      this.validateWhatsappNumbers(dto);
      await this.checkUniqueness(dto, code);

      //   Check if email is changed
      if (dto.email && dto.email !== manufacturer.email) {
        manufacturer.isEmailVerified = false;
      }

      const updatedManufacturer = this.manufacturerRepository.merge(
        manufacturer,
        dto,
      );

      return await this.manufacturerRepository.save(updatedManufacturer);
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async toggleStatus(
    code: string,
    dto: ToggleStatusReqDto,
  ): Promise<UpdateStatusResDto> {
    try {
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode: code },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      manufacturer.isActive = dto.isActive;
      const updatedManufacturer =
        await this.manufacturerRepository.save(manufacturer);
      return {
        manufacturerCode: updatedManufacturer.manufacturerCode,
        isActive: updatedManufacturer.isActive,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async remove(code: string) {
    try {
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode: code },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      if (
        manufacturer.subscriptionsCodes &&
        manufacturer.subscriptionsCodes.length > 0
      ) {
        throw new ConflictException(
          'Deletion not allowed. Manufacturer has active subscriptions.',
        );
      }

      await this.manufacturerRepository.remove(manufacturer);
      return;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async bulkRemove(dto: BulkDeleteReqDto) {
    try {
      const manufacturers = await this.manufacturerRepository.find({
        where: { manufacturerCode: In(dto.codes) },
      });

      if (manufacturers.length === 0) {
        throw new NotFoundException(
          'No manufacturers found with the provided codes',
        );
      }

      for (const manufacturer of manufacturers) {
        if (
          manufacturer.subscriptionsCodes &&
          manufacturer.subscriptionsCodes.length > 0
        ) {
          throw new ConflictException(
            `Deletion not allowed. Manufacturer ${manufacturer.manufacturerCode} has active subscriptions.`,
          );
        }
      }

      await this.manufacturerRepository.remove(manufacturers);
      return;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async getManufacturerDetails(
    code: string,
  ): Promise<GetManufacturerDetailsResDto> {
    try {
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode: code },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      // Count active and inactive subscriptions
      const [activeSubscriptions, inactiveSubscriptions] = await Promise.all([
        this.subscriptionRepository.count({
          where: { manufacturerCode: code, isActive: true },
        }),
        this.subscriptionRepository.count({
          where: { manufacturerCode: code, isActive: false },
        }),
      ]);

      // Count active and inactive dealers
      let activeDealers = 0;
      let inactiveDealers = 0;

      if (manufacturer.dealerCodes?.length) {
        [activeDealers, inactiveDealers] = await Promise.all([
          this.dealerRepository.count({
            where: {
              dealerCode: In(manufacturer.dealerCodes),
              isActive: true,
            },
          }),
          this.dealerRepository.count({
            where: {
              dealerCode: In(manufacturer.dealerCodes),
              isActive: false,
            },
          }),
        ]);
      }

      return {
        manufacturerName: manufacturer?.manufacturerName,
        manufacturerCode: manufacturer?.manufacturerCode,
        address: manufacturer?.address,
        mobileNumber: manufacturer?.mobileNumber,
        whatsappNumber: manufacturer?.whatsappNumber,
        email: manufacturer?.email,
        activeSubscriptions,
        inactiveSubscriptions,
        activeDealers,
        inactiveDealers,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async removeSubscription(manufacturerCode: string, subscriptionCode: string) {
    const deleteResult = await this.subscriptionRepository.delete({
      subscriptionCode,
      manufacturerCode,
    });

    if (deleteResult.affected === 0) {
      throw new NotFoundException('Subscription not found');
    }

    // Update manufacturer's subscriptionsCodes - only fetch needed fields
    const manufacturer = await this.manufacturerRepository.findOne({
      where: { manufacturerCode },
      select: ['manufacturerCode', 'subscriptionsCodes'],
    });

    if (manufacturer?.subscriptionsCodes?.length) {
      await this.manufacturerRepository.update(
        { manufacturerCode },
        {
          subscriptionsCodes: manufacturer.subscriptionsCodes.filter(
            (code) => code !== subscriptionCode,
          ),
        },
      );
    }

    return;
  }

  async listDealers(manufacturerCode: string, query: ListDealerReqDto) {
    try {
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode },
        select: ['manufacturerCode', 'dealerCodes'],
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      const {
        search,
        createdBy,
        startDate,
        endDate,
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'DESC',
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

      // Get approved dealer codes from manufacturer
      const approvedDealerCodes = manufacturer.dealerCodes || [];

      // Get dealer requests for this manufacturer (pending)
      const dealerRequests = await this.dealerRequestRepository.find({
        where: { manufacturerCode, status: DealerStatusEnum.PENDING },
        select: ['dealerCode', 'status'],
      });

      // Combine all dealer codes
      const pendingDealerCodes = dealerRequests.map((dr) => dr.dealerCode);
      const allDealerCodes = [
        ...new Set([...approvedDealerCodes, ...pendingDealerCodes]),
      ];

      if (allDealerCodes.length === 0) {
        return {
          isError: false,
          message: 'List of dealers fetched successfully for this manufacturer',
          data: [],
          meta: {
            total: 0,
            page,
            limit,
            totalPages: 0,
          },
        };
      }

      // Create map for fast status lookup
      const requestStatusMap = new Map<string, DealerStatusEnum>();
      approvedDealerCodes.forEach((code) => {
        requestStatusMap.set(code, DealerStatusEnum.APPROVED);
      });
      dealerRequests.forEach((dr) => {
        requestStatusMap.set(dr.dealerCode, dr.status);
      });

      // Fetch dealer data using those dealerCodes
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

      // Filter by dealer codes from manufacturer
      queryBuilder.where('dealer.dealerCode IN (:...dealerCodes)', {
        dealerCodes: allDealerCodes,
      });

      // Search across dealer name, email, and GST number
      if (
        search &&
        search.length > 0 &&
        search !== 'undefined' &&
        search !== 'null'
      ) {
        queryBuilder.andWhere(
          '(LOWER(dealer.dealerName) LIKE LOWER(:search) OR LOWER(dealer.dealerCode) LIKE LOWER(:search))',
          { search: `%${search}%` },
        );
      }

      // Filter by createdBy
      if (
        createdBy &&
        createdBy.length > 0 &&
        createdBy !== 'undefined' &&
        createdBy !== 'null'
      ) {
        queryBuilder.andWhere('dealer.createdBy = :createdBy', { createdBy });
      }

      // Filter by date range
      if (startDate && endDate) {
        const formattedStartDate = `${startDate} 00:00:00`;
        const formattedEndDate = `${endDate} 23:59:59`;
        queryBuilder.andWhere(
          'dealer.createdAt BETWEEN :startDate AND :endDate',
          {
            startDate: formattedStartDate,
            endDate: formattedEndDate,
          },
        );
      } else if (startDate) {
        const formattedStartDate = `${startDate} 00:00:00`;
        queryBuilder.andWhere('dealer.createdAt >= :startDate', {
          startDate: formattedStartDate,
        });
      } else if (endDate) {
        const formattedEndDate = `${endDate} 23:59:59`;
        queryBuilder.andWhere('dealer.createdAt <= :endDate', {
          endDate: formattedEndDate,
        });
      }

      // Sorting
      queryBuilder.orderBy(`dealer.${sortBy}`, sortOrder);

      // Pagination
      queryBuilder.skip((page - 1) * limit).take(limit);

      const [dealers, total] = await queryBuilder.getManyAndCount();

      // Attach request status to each dealer
      const data = dealers.map((dealer) => ({
        ...dealer,
        requestStatus: requestStatusMap.get(dealer.dealerCode) || null,
      }));

      return {
        isError: false,
        message: 'List of dealers fetched successfully for this manufacturer',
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
      throw error;
    }
  }

  async getOrderConfig(
    manufacturerCode: string,
  ): Promise<GetOrderConfigResDto> {
    try {
      const orderConfig = await this.orderConfigRepository.findOne({
        where: { manufacturerCode: manufacturerCode },
      });

      if (!orderConfig) {
        throw new NotFoundException('Order configuration not found');
      }

      const { ...response } = orderConfig;
      return response;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async upsertOrderConfig(
    body: UpsertOrderConfigReqDto,
    createdBy: string,
  ): Promise<GetOrderConfigResDto> {
    const { mnfCode, ...fields } = body;

    // Validate manufacturer exists
    const manufacturer = await this.manufacturerRepository.findOne({
      where: { manufacturerCode: mnfCode },
    });

    if (!manufacturer) {
      throw new NotFoundException('Manufacturer not found');
    }

    // Check existing config
    let orderConfig = await this.orderConfigRepository.findOne({
      where: { manufacturerCode: mnfCode },
    });

    // Create or Update
    if (!orderConfig) {
      // CREATE
      orderConfig = this.orderConfigRepository.create({
        manufacturerCode: mnfCode,
        ...fields,
        createdBy,
      });
    } else {
      // UPDATE
      Object.assign(orderConfig, fields);
      orderConfig.updatedBy = createdBy;
    }

    const saved = await this.orderConfigRepository.save(orderConfig);

    const { ...response } = saved;
    return response;
  }

  async getDealerListForSelection(
    manufacturerCode: string,
  ): Promise<ManageDealerResDto> {
    try {
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      // Get all dealers
      const allDealers = await this.dealerRepository.find({
        select: ['dealerCode', 'dealerName'],
      });

      // Get all dealer requests for this dealer
      const dealerRequests = await this.dealerRequestRepository.find({
        where: { manufacturerCode },
      });

      // Create a map of manufacturer code to request status for quick lookup
      const requestStatusMap = new Map<string, DealerStatusEnum>();
      dealerRequests.forEach((req) => {
        requestStatusMap.set(req.dealerCode, req.status);
      });

      const accessibleDealers: any[] = [];
      const unaccessedDealers: any[] = [];

      // Process each manufacturer
      for (const dealer of allDealers) {
        const requestStatus = requestStatusMap.get(dealer.dealerCode);
        const dealerItem = {
          dealerCode: dealer.dealerCode,
          dealerName: dealer.dealerName,
        };

        if (requestStatus === DealerStatusEnum.APPROVED) {
          // Accessible: approved requests
          accessibleDealers.push({
            ...dealerItem,
            isApproved: true,
            isPending: false,
            isRejected: false,
            isBlacklisted: false,
            isNotRequested: false,
          });
        } else if (requestStatus === DealerStatusEnum.PENDING) {
          // Accessible: pending requests
          accessibleDealers.push({
            ...dealerItem,
            isApproved: false,
            isPending: true,
            isRejected: false,
            isBlacklisted: false,
            isNotRequested: false,
          });
        } else if (requestStatus === DealerStatusEnum.BLACKLISTED) {
          // Unaccessed: blacklisted request
          unaccessedDealers.push({
            ...dealerItem,
            isApproved: false,
            isPending: false,
            isRejected: false,
            isBlacklisted: true,
            isNotRequested: false,
          });
        } else if (requestStatus === DealerStatusEnum.REJECTED) {
          // Unaccessed: rejected request
          unaccessedDealers.push({
            ...dealerItem,
            isApproved: false,
            isPending: false,
            isRejected: true,
            isBlacklisted: false,
            isNotRequested: false,
          });
        } else {
          // Unaccessed: no request made
          unaccessedDealers.push({
            ...dealerItem,
            isApproved: false,
            isPending: false,
            isRejected: false,
            isBlacklisted: false,
            isNotRequested: true,
          });
        }
      }

      return {
        accessibleDealers,
        unaccessedDealers,
      };
    } catch (error) {
      Logger.error(error.message, error.stack, 'getDealerListForSelection');
      throw error;
    }
  }

  async manageDealer(manufacturerCode: string, dto: ManageDealerReqDto) {
    try {
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      const newDealerCodes = dto.dealerCodes || [];

      // Validate all dealer codes exist before making any changes
      if (newDealerCodes.length > 0) {
        const existingDealer = await this.dealerRepository.find({
          where: { dealerCode: In(newDealerCodes) },
          select: ['dealerCode'],
        });
        const existingCodes = existingDealer.map((m) => m.dealerCode);
        const invalidCodes = newDealerCodes.filter(
          (code) => !existingCodes.includes(code),
        );

        if (invalidCodes.length > 0) {
          throw new NotFoundException(
            `Dealer not found: ${invalidCodes.join(', ')}`,
          );
        }
      }

      // Get existing dealer requests for this manufacturer
      const existingRequests = await this.dealerRequestRepository.find({
        where: { manufacturerCode },
      });

      const existingRequestMap = new Map<string, any>();
      existingRequests.forEach((req) => {
        existingRequestMap.set(req.dealerCode, req);
      });

      // Find dealers to add (in new list but not in existing requests)
      const toAdd = newDealerCodes.filter(
        (code) => !existingRequestMap.has(code),
      );

      // Find dealers to update (in existing requests)
      const toUpdate = newDealerCodes.filter(
        (code) =>
          existingRequestMap.get(code)?.status === DealerStatusEnum.REJECTED,
      );

      // Find dealers to remove (in existing requests but not in new list)
      const toRemove = existingRequests
        .filter((req) => !newDealerCodes.includes(req.dealerCode))
        .map((req) => req.dealerCode);

      // Create new dealer requests for added manufacturers
      if (toAdd.length > 0) {
        const newRequests = toAdd.map((dealerCode) => {
          return this.dealerRequestRepository.create({
            dealerCode,
            manufacturerCode,
            status: DealerStatusEnum.PENDING,
            requestDate: new Date(),
          });
        });
        await this.dealerRequestRepository.save(newRequests);
      }

      //Update the existing dealer requests for the dealers
      if (toUpdate.length > 0) {
        for (const dealerCode of toUpdate) {
          const existingRequest = existingRequestMap.get(dealerCode);
          if (existingRequest) {
            existingRequest.status = DealerStatusEnum.PENDING;
            existingRequest.requestDate = new Date();
            await this.dealerRequestRepository.save(existingRequest);
          }
        }
      }

      // Remove dealer requests for removed dealers
      if (toRemove.length > 0) {
        const requestsToRemove = existingRequests.filter((req) => {
          return toRemove.includes(req.dealerCode);
        });

        const approvedCodes = requestsToRemove
          .filter((req) => req.status === DealerStatusEnum.APPROVED)
          .map((req) => req.dealerCode);

        if (approvedCodes.length > 0) {
          throw new ConflictException(
            `Cannot unassign approved dealer associations: ${approvedCodes.join(', ')}`,
          );
        }
        const pendingToRemove = requestsToRemove
          .filter((req) => req.status === DealerStatusEnum.PENDING)
          .map((req) => req.dealerCode);

        if (pendingToRemove.length > 0) {
          await this.dealerRequestRepository.delete({
            dealerCode: In(pendingToRemove),
            manufacturerCode,
          });
        }
      }

      // Update Manufacturer's dealerCodes to match approved requests only
      const approvedRequests = await this.dealerRequestRepository.find({
        where: {
          dealerCode: In(newDealerCodes),
          manufacturerCode,
          status: DealerStatusEnum.APPROVED,
        },
      });
      const approvedDealerCodes = approvedRequests.map((req) => req.dealerCode);

      // check if the manufacturer contains the dealer code or not, if yes, do nothing, if not, add the dealer code in the manufacturer
      if (manufacturer.dealerCodes) {
        manufacturer.dealerCodes = manufacturer.dealerCodes.filter((code) =>
          approvedDealerCodes.includes(code),
        );
      }

      // check one by another approvedDealerCodes that contain the manufacturer code or not, if not, then add the manufacturer code in the dealer
      for (const dealerCode of approvedDealerCodes) {
        const dealer = await this.dealerRepository.findOne({
          where: { dealerCode },
        });
        if (dealer) {
          if (!dealer.manufacturerCodes?.includes(manufacturerCode)) {
            dealer.manufacturerCodes = dealer.manufacturerCodes
              ? [...dealer.manufacturerCodes, manufacturerCode]
              : [manufacturerCode];
            await this.dealerRepository.save(dealer);
          }
        }
      }

      manufacturer.dealerCodes = approvedDealerCodes;
      await this.manufacturerRepository.save(manufacturer);
      return;
    } catch (error) {
      Logger.error(error.message, error.stack, 'manageDealer');
      throw error;
    }
  }
}
