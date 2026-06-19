import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  BillingPartyDto,
  GetOrderListResDto,
  PartyGroupDto,
  PartyNameDto,
  ItemNameDto,
  LotNoDTO,
  GradeDto,
  SubGradeDto,
  RateDto,
  CreateOrderResDto,
  EditOrderDataResDto,
  OrderConfigResDto,
  updateOrderResDto,
} from './dto/res';
import { AuthRequest } from '@shareable/interface';
import { Logger } from '@shareable/logger';
import {
  BillingPartyRequestApprovalRepository,
  DealerOrderRepository,
  DealerRepository,
  LotRepository,
  GradeRepository,
  ItemRepository,
  ManufacturerRepository,
  PartyMappingRepository,
  PriceListRepository,
  PartyGroupRepository,
  SubGradeRepository,
  PartyRepository,
  OrderConfigRepository,
} from '@shareable/database/repository';
import {
  BillingPartyApprovalStatus,
  DealerOrderStatusEnum,
} from '@shareable/enum';
import { PartyEntity } from '@shareable/database/entities';
import {
  GetDropDownPartyNameDto,
  GetDropDownLotNoDto,
  GetDropDownSubGradeDto,
  GetDropDownRateDto,
  ManufacturerCodeDto,
  GetOrderListReqDto,
  CreateOrderDto,
  updateOrderDto,
} from './dto/req';
import { Workbook } from 'exceljs';
import { Response } from 'express';

@Injectable()
export class OrdersService {
  constructor(
    private readonly dealerRepository: DealerRepository,
    private readonly dealerOrderRepository: DealerOrderRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly billingPartyRequestApprovalRepository: BillingPartyRequestApprovalRepository,
    private readonly partyGroupRepository: PartyGroupRepository,
    private readonly partyMappingRepository: PartyMappingRepository,
    private readonly itemRepository: ItemRepository,
    private readonly lotRepository: LotRepository,
    private readonly gradeRepository: GradeRepository,
    private readonly subGradeRepository: SubGradeRepository,
    private readonly priceListRepository: PriceListRepository,
    private readonly partyRepository: PartyRepository,
    private readonly orderConfigRepository: OrderConfigRepository,
  ) {}

  //  Selected Columns (follow your pattern)
  private readonly selectedColumn = [
    'orders.orderNumber AS orderNumber',
    'orders.orderRefNumber AS orderRefNumber',
    'billingParty.partyName AS billingPartyName',
    'party.partyName AS partyName',
    'party.address AS address',
    'partyGroup.groupName AS partyGroup',
    'item.itemName AS itemName',
    'orders.orderStatus AS status',
    'orders.orderDate AS orderDate',
    'orders.lotNumber AS lotNumber',
    'grade.gradeName AS grade',
    'subGrade.subGradeName AS subGrade',
    'orders.boxPieces AS boxPieces',
    'orders.itemQuantity AS quantity',
    'orders.copsPieces AS copsPieces',
    'orders.itemRate AS rate',
    'orders.orderRemark AS remark',
    'orders.itemDesign AS design',
    'orders.itemColor AS color',
    'orders.shadeName AS shade',
    'orders.beamEnds AS ends',
    'orders.beamWidth AS width',
    'orders.beamLength AS length',
    'orders.approvedByName AS approvedByName',
    'orders.approvedQuantity AS approvedQuantity',
  ];

  // Join function
  private getOrderListFnc(manufacturerCode: string) {
    try {
      const qb = this.dealerOrderRepository
        .createQueryBuilder('orders')
        .leftJoin(
          'orders.party',
          'party',
          'orders.partyCode = party.partyCode AND orders.manufacturerCode = party.manufacturerCode',
        )
        .leftJoin(
          'orders.item',
          'item',
          'orders.itemCode = item.itemCode AND orders.manufacturerCode = item.manufacturerCode',
        )
        .leftJoin(
          'orders.partyGroup',
          'partyGroup',
          'orders.groupCode = partyGroup.groupCode AND orders.manufacturerCode = partyGroup.manufacturerCode',
        )
        .leftJoin(
          'orders.billingParty',
          'billingParty',
          'orders.billingPartyId = billingParty.id AND orders.dealerCode = billingParty.dealerCode',
        )
        .leftJoin(
          'orders.grade',
          'grade',
          'orders.itemGrade = grade.gradeCode AND orders.manufacturerCode = grade.manufacturerCode',
        )
        .leftJoin(
          'orders.subGrade',
          'subGrade',
          'orders.subGradeCode = subGrade.subGradeCode AND orders.manufacturerCode = subGrade.manufacturerCode',
        );

      qb.where('orders.manufacturerCode = :manufacturerCode', {
        manufacturerCode,
      });

      qb.select(this.selectedColumn);

      return qb;
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }

  private async validateManufacturer(manufacturerCode: string) {
    const manufacturer = await this.manufacturerRepository.findOne({
      where: { manufacturerCode },
    });

    if (!manufacturer) {
      throw new BadRequestException(
        `Invalid manufacturer code: ${manufacturerCode}`,
      );
    }

    return manufacturer;
  }

  private async validateDealer(dealerCode: string, manufacturerCode: string) {
    const dealer = await this.dealerRepository.findOne({
      where: { dealerCode },
    });
    if (!dealer || !dealer.manufacturerCodes?.includes(manufacturerCode)) {
      throw new BadRequestException(
        `Invalid manufacturer code for this dealer: ${manufacturerCode}`,
      );
    }

    return dealer;
  }

  private excelColumns = [
    { header: 'SR. NO.', key: 'srNo', width: 10 },
    { header: 'ORDER NO.', key: 'orderNumber', width: 20 },
    { header: 'BILLING PARTY', key: 'billingPartyName', width: 20 },
    { header: 'ORDER REF NO.', key: 'orderRefNumber', width: 20 },
    { header: 'PARTY GROUP', key: 'partyGroup', width: 20 },
    { header: 'PARTY NAME', key: 'partyName', width: 20 },
    { header: 'ADDRESS', key: 'address', width: 20 },
    { header: 'ITEM NAME', key: 'itemName', width: 20 },
    { header: 'LOT NO.', key: 'lotNumber', width: 20 },
    { header: 'GRADE', key: 'grade', width: 20 },
    { header: 'SUB GRADE', key: 'subGrade', width: 20 },
    { header: 'PIECES/BOX', key: 'boxPieces', width: 20 },
    { header: 'QUANTITY IN KGS', key: 'quantityInKgs', width: 20 },
    { header: 'APPROVED QUANTITY', key: 'approvedQuantity', width: 20 },
    { header: 'APPROVED BY', key: 'approvedByName', width: 20 },
    { header: 'ORDER DATE', key: 'orderDate', width: 20 },
    { header: 'COPS/CHEESE', key: 'copsCheese', width: 20 },
    { header: 'RATE', key: 'rate', width: 20 },
    { header: 'REMARK', key: 'remark', width: 20 },
    { header: 'DESIGN', key: 'design', width: 20 },
    { header: 'COLOR', key: 'color', width: 20 },
    { header: 'SHADE', key: 'shade', width: 20 },
    { header: 'ENDS', key: 'ends', width: 20 },
    { header: 'WIDTH', key: 'width', width: 20 },
    { header: 'LENGTH', key: 'length', width: 20 },
    { header: 'STATUS', key: 'status', width: 20 },
  ];

  async getList(
    req: AuthRequest,
    query: GetOrderListReqDto,
  ): Promise<GetOrderListResDto> {
    try {
      const { status, page = 1, limit = 10, search } = query;

      // Manufacturer validate
      const { manufacturerCode } = await this.validateManufacturer(
        query.manufacturerCode,
      );

      // Dealer validate
      const dealerCode = req.user.id;

      await this.validateDealer(dealerCode as string, manufacturerCode);

      //  Step 2: Orders Query Builder
      const qb = this.getOrderListFnc(manufacturerCode);
      //  STATUS FILTER
      if (status) {
        qb.andWhere('orders.orderStatus = :status', { status });
      }

      // SEARCH FILTER
      if (search) {
        qb.andWhere(
          '(LOWER(orders.orderNumber) LIKE LOWER(:search) OR LOWER(billingParty.partyName) LIKE LOWER(:search))',
          {
            search: `%${search}%`,
          },
        );
      }

      // PAGINATION
      // Clone query before pagination
      const total = await qb.getCount();

      // Apply pagination
      qb.offset((Number(page) - 1) * Number(limit)).limit(Number(limit));

      const data = await qb.getRawMany();

      return {
        isError: false,
        message: 'Order list fetched successfully',
        data,
        meta: {
          total,
          page: Number(page),
          limit: Number(limit),
          totalPages: Math.ceil(total / Number(limit)),
        },
      };
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }

  async billingParty(
    req: AuthRequest,
    query: ManufacturerCodeDto,
  ): Promise<BillingPartyDto[]> {
    try {
      const { manufacturerCode } = await this.validateManufacturer(
        query.manufacturerCode,
      );

      //  Dealer validate
      const dealerCd = req.user.id;

      const { dealerCode } = await this.validateDealer(
        dealerCd as string,
        manufacturerCode,
      );

      // Billing Party (Approved Only)
      const billingPartyData = await this.billingPartyRequestApprovalRepository
        .createQueryBuilder('approval')
        .innerJoin('approval.billingParty', 'billingParty')
        .where('approval.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        })
        .andWhere('approval.dealerCode = :dealerCode', {
          dealerCode: dealerCode,
        })
        .andWhere('approval.approvalStatus = :status', {
          status: BillingPartyApprovalStatus.APPROVED,
        })
        .select(['billingParty.id AS id', 'billingParty.partyName AS name'])
        .getRawMany();

      return billingPartyData;
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }

  async partyGroup(
    req: AuthRequest,
    query: ManufacturerCodeDto,
  ): Promise<PartyGroupDto[]> {
    try {
      const { manufacturerCode } = await this.validateManufacturer(
        query.manufacturerCode,
      );

      const dealerCd = req.user.id;

      const { dealerCode } = await this.validateDealer(
        dealerCd as string,
        manufacturerCode,
      );

      // Party Group
      const partyGroupData = await this.partyMappingRepository
        .createQueryBuilder('mapping')
        .innerJoin(
          'mapping.partyGroup',
          'partyGroup',
          `
            partyGroup.MNF_CODE = mapping.MNF_CODE
          `,
        )
        .where('mapping.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        })
        .andWhere('mapping.dealerCode = :dealerCode', {
          dealerCode,
        })
        .select([
          'partyGroup.groupCode AS groupCode',
          'partyGroup.groupName AS groupName',
        ])
        .distinct()
        .getRawMany();

      return partyGroupData;
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }

  async partyName(
    req: AuthRequest,
    query: GetDropDownPartyNameDto,
  ): Promise<PartyNameDto[]> {
    try {
      const dealerCd = req.user.id;

      const { manufacturerCode } = await this.validateManufacturer(
        query.manufacturerCode,
      );

      const { dealerCode } = await this.validateDealer(
        dealerCd as string,
        manufacturerCode,
      );

      const partyData = await this.partyMappingRepository
        .createQueryBuilder('mapping')
        .innerJoin(
          PartyEntity,
          'party',
          `
          mapping.ADR_CODE = party.ADR_CODE
          AND mapping.MNF_CODE = party.MNF_CODE
          `,
        )
        .where('mapping.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        })
        .andWhere('mapping.groupCode = :partyGroupCode', {
          partyGroupCode: query.partyGroupCode,
        })
        .andWhere('mapping.dealerCode = :dealerCode', {
          dealerCode,
        })
        .select([
          'party.partyCode AS partyCode',
          'party.partyName AS partyName',
          'party.address AS address',
        ])
        .getRawMany();

      return partyData;
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }

  async itemName(
    req: AuthRequest,
    query: ManufacturerCodeDto,
  ): Promise<ItemNameDto[]> {
    try {
      const { manufacturerCode } = await this.validateManufacturer(
        query.manufacturerCode,
      );

      const dealerCd = req.user.id;

      await this.validateDealer(dealerCd as string, manufacturerCode);

      // Item Name
      const itemNameData = await this.itemRepository.find({
        where: {
          manufacturerCode: manufacturerCode,
          isActive: true,
        },
        select: ['itemCode', 'itemName'],
      });

      return itemNameData;
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }

  async lotNo(
    req: AuthRequest,
    query: GetDropDownLotNoDto,
  ): Promise<LotNoDTO[]> {
    try {
      const itemCode = query.itemCode;

      const { manufacturerCode } = await this.validateManufacturer(
        query.manufacturerCode,
      );

      const dealerCd = req.user.id;

      await this.validateDealer(dealerCd as string, manufacturerCode);

      // Lot Number
      const lotNumberData = await this.lotRepository
        .createQueryBuilder('lot')
        .where('lot.manufacturerCode = :manufacturerCode', { manufacturerCode })
        .andWhere('lot.itemCode = :itemCode', { itemCode })
        .andWhere('lot.isActive = :isActive', { isActive: true })
        .select(['lot.lotNumber AS lotNumber'])
        .getRawMany();

      return lotNumberData.map((i) => ({
        lotNumber: i.lotNumber,
        lotName: i.lotNumber,
      }));
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }

  async grade(
    req: AuthRequest,
    query: ManufacturerCodeDto,
  ): Promise<GradeDto[]> {
    try {
      const { manufacturerCode } = await this.validateManufacturer(
        query.manufacturerCode,
      );

      const dealerCd = req.user.id;

      await this.validateDealer(dealerCd as string, manufacturerCode);

      // Grade
      const gradeData = await this.gradeRepository.find({
        where: {
          manufacturerCode: manufacturerCode,
        },
        select: ['gradeCode', 'gradeName'],
      });

      return gradeData;
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }

  async subGrade(
    req: AuthRequest,
    query: GetDropDownSubGradeDto,
  ): Promise<SubGradeDto[]> {
    try {
      const gradeCode = query.gradeCode;

      const { manufacturerCode } = await this.validateManufacturer(
        query.manufacturerCode,
      );

      const dealerCd = req.user.id;

      await this.validateDealer(dealerCd as string, manufacturerCode);

      const subGradeData = await this.subGradeRepository.find({
        where: {
          manufacturerCode: manufacturerCode,
          gradeCode: gradeCode,
        },
        select: ['subGradeCode', 'subGradeName', 'rateDifference'],
      });

      return subGradeData;
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }

  async getRate(req: AuthRequest, query: GetDropDownRateDto): Promise<RateDto> {
    try {
      const itemCode = query.itemCode;
      const gradeName = query.gradeName;
      const subGradeCode = query.subGradeCode;

      //  Manufacturer validate
      const { manufacturerCode } = await this.validateManufacturer(
        query.manufacturerCode,
      );

      //  Dealer validate
      const dealerCd = req.user.id;
      await this.validateDealer(dealerCd as string, manufacturerCode);

      //  Get rate from Price List
      const rateData = await this.priceListRepository
        .createQueryBuilder('price')
        .where('price.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        })
        .andWhere('price.itemCode = :itemCode', { itemCode })
        .andWhere('price.gradeName = :gradeName', { gradeName })
        .andWhere('price.subGradeCode = :subGradeCode', { subGradeCode })
        .getOne();

      if (!rateData) {
        throw new BadRequestException('Rate not found');
      }

      return {
        itemRate: Number(rateData.itemRate),
      };
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }
  // Create Order POST API
  async createOrder(
    dto: CreateOrderDto,
    req: AuthRequest,
  ): Promise<CreateOrderResDto> {
    try {
      const dealerCd = req.user.id;

      // Validate manufacturer
      const { manufacturerCode } = await this.validateManufacturer(
        dto.manufacturerCode,
      );

      // Get dealer info from token
      const { dealerCode } = await this.validateDealer(
        dealerCd as string,
        manufacturerCode,
      );

      // Get last order for this dealer to generate dealer-wise serial
      const lastOrder = await this.dealerOrderRepository
        .createQueryBuilder('order')
        .where('order.dealerCode = :dealerCode', { dealerCode })
        .orderBy('order.createdAt', 'DESC')
        .getOne();

      // Dealer-wise sequence
      const nextSequence = lastOrder ? lastOrder.orderNumber1 + 1 : 1;

      // Generate order number
      const orderNumber = `${dealerCode}/${nextSequence}`;

      const order = this.dealerOrderRepository.create({
        ...dto,
        manufacturerCode,
        dealerCode,
        orderNumber,
        orderNumber1: nextSequence,
        orderDate: new Date(),
        itemRate: dto?.rate,
        mrpRate: dto?.rate,
        itemAmount: dto?.itemQuantity * dto?.rate,
        orderStatus: DealerOrderStatusEnum.PENDING,
        approvedQuantity: 0,
      });

      // Save to DB
      const savedOrder = await this.dealerOrderRepository.save(order);

      return savedOrder;
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }

  // export data in excel formate
  async exportOrderListToExcel(
    req: AuthRequest,
    manufacturerCd: string,
    res: Response,
  ): Promise<void> {
    try {
      const { manufacturerCode } =
        await this.validateManufacturer(manufacturerCd);

      const dealerCd = req.user.id;

      await this.validateDealer(dealerCd as string, manufacturerCode);

      //  Step 2: Orders Query Builder
      const qb = this.getOrderListFnc(manufacturerCode);

      const rawData = await qb.orderBy('orders.createdAt', 'DESC').getRawMany();

      //  Create Workbook
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Orders List');

      worksheet.columns = this.excelColumns;

      // Add Rows
      rawData.forEach((item, index) => {
        worksheet.addRow({
          srNo: index + 1,
          ...item,
        });
      });

      // Set Headers
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );

      const fileName = `Orders_${new Date()
        .toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' })
        .replace(' ', 'T')
        .replace(/:/g, '-')}.xlsx`;

      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${fileName}"`,
      );

      // Write File to Response
      await workbook.xlsx.write(res);

      res.end(); // important
    } catch (error) {
      Logger.error(error.message, error.stack, 'exportOrderListToExcel');
      throw error;
    }
  }

  async getOrderConfigData(
    manufacturerCode: string,
  ): Promise<OrderConfigResDto> {
    try {
      await this.validateManufacturer(manufacturerCode);

      const orderConfig = await this.orderConfigRepository.findOne({
        where: { manufacturerCode },
      });

      if (!orderConfig) {
        throw new NotFoundException('Order configuration not found');
      }

      return orderConfig;
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }

  async getOrderData(
    req: AuthRequest,
    manufacturerCode: string,
    id: string,
  ): Promise<EditOrderDataResDto> {
    const dealerCd = req.user.id;

    // Validate manufacturer
    await this.validateManufacturer(manufacturerCode);

    // Validate dealer
    const { dealerCode } = await this.validateDealer(
      dealerCd as string,
      manufacturerCode,
    );

    const orderId = `${manufacturerCode}_${dealerCode}/${id}`;

    const order = await this.dealerOrderRepository
      .createQueryBuilder('order')
      .leftJoin('order.billingParty', 'billingParty')
      .leftJoin(
        'order.partyGroup',
        'pg',
        'pg.manufacturerCode = order.manufacturerCode AND pg.groupCode = order.groupCode',
      )

      .leftJoin(
        'order.party',
        'p',
        'p.manufacturerCode = order.manufacturerCode AND p.partyCode = order.partyCode',
      )

      .leftJoin(
        'order.item',
        'i',
        'i.manufacturerCode = order.manufacturerCode AND i.itemCode = order.itemCode',
      )

      .leftJoin(
        'order.grade',
        'g',
        'g.manufacturerCode = order.manufacturerCode AND g.gradeCode = order.itemGrade',
      )

      .leftJoin(
        'order.subGrade',
        'sg',
        'sg.manufacturerCode = order.manufacturerCode AND sg.subGradeCode = order.subGradeCode',
      )

      .leftJoin(
        'order.lot',
        'lot',
        'lot.manufacturerCode = order.manufacturerCode AND lot.lotNumber = order.lotNumber',
      )
      .where('order.id = :orderId', { orderId })
      .select([
        'order.id AS id',
        'order.manufacturerCode AS manufacturerCode',
        'order.dealerCode AS dealerCode',
        'order.orderNumber AS orderNumber',
        'order.orderDate AS orderDate',
        'order.boxPieces AS boxPieces',
        'order.itemQuantity AS itemQuantity',
        'order.copsPieces AS copsPieces',
        'order.itemRate AS itemRate',
        'order.mrpRate AS mrpRate',
        'order.itemAmount AS itemAmount',
        'order.entryDate AS entryDate',
        'order.orderStatus AS orderStatus',
        'order.approvalDate AS approvalDate',
        'order.orderRemark AS orderRemark',
        'order.groupCode AS groupCode',
        'order.partyCode AS partyCode',
        'order.orderRefNumber AS orderRefNumber',
        'order.approvalStatus AS approvalStatus',
        'order.approvedByName AS approvedByName',
        'order.approvedQuantity AS approvedQuantity',
        'order.agePercentage AS agePercentage',
        'order.itemDesign AS itemDesign',
        'order.itemColor AS itemColor',
        'order.shadeName AS shadeName',
        'order.beamEnds AS beamEnds',
        'order.beamWidth AS beamWidth',
        'order.beamLength AS beamLength',
        'billingParty.id AS billingPartyId',
        'billingParty.partyName AS billingPartyName',
        'pg.groupCode AS groupCode',
        'pg.groupName AS groupName',
        'p.partyCode AS partyCode',
        'p.partyName AS partyName',
        'p.address AS address',
        'i.itemCode AS itemCode',
        'i.itemName AS itemName',
        'g.gradeCode AS gradeCode',
        'g.gradeName AS gradeName',
        'sg.subGradeCode AS subGradeCode',
        'sg.subGradeName AS subGradeName',
        'lot.lotNumber AS lotNumber',
      ])
      .getRawOne();

    if (!order) {
      throw new NotFoundException('Order not found on this id');
    }

    return {
      ...order, // spreads all entity fields
      billingParty: order.billingPartyId
        ? {
            id: order.billingPartyId,
            name: order.billingPartyName,
          }
        : null,

      partyGroup: order.groupCode
        ? {
            groupCode: order.groupCode,
            groupName: order.groupName,
          }
        : null,

      partyName: order.partyCode
        ? {
            partyCode: order.partyCode,
            partyName: order.partyName,
            address: order.address,
          }
        : null,

      itemName: order.itemCode
        ? {
            itemCode: order.itemCode,
            itemName: order.itemName,
          }
        : null,

      grade: order.gradeCode
        ? {
            gradeCode: order.gradeCode,
            gradeName: order.gradeName,
          }
        : null,

      subGrade: order.subGradeCode
        ? {
            subGradeCode: order.subGradeCode,
            subGradeName: order.subGradeName,
          }
        : null,

      lotNumber: order.lotNumber
        ? {
            lotNumber: order.lotNumber,
            lotName: order.lotNumber,
          }
        : null,
    };
  }

  async updateOrder(
    req: AuthRequest,
    manufacturerCode: string,
    id: string,
    dto: updateOrderDto,
  ): Promise<updateOrderResDto> {
    try {
      const dealerCode = String(req.user.id);

      await this.validateManufacturer(manufacturerCode);

      await this.validateDealer(dealerCode, manufacturerCode);

      const orderId = `${manufacturerCode}_${dealerCode}/${id}`;

      const order = await this.dealerOrderRepository.findOne({
        where: { id: orderId },
      });

      if (!order) {
        throw new NotFoundException('Order not found on this id');
      }

      const { rate, ...restDto } = dto;

      // merge only sent fields
      this.dealerOrderRepository.merge(order, restDto);

      if (rate !== undefined) {
        order.itemRate = rate;
        order.mrpRate = rate;
      }

      // recalc amount if needed
      const quantity = dto.itemQuantity ?? order.itemQuantity;
      const itemRate = rate ?? order.itemRate;

      order.itemAmount = quantity * itemRate;

      const result = await this.dealerOrderRepository.save(order);

      return result;
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }
}
