import { Injectable } from '@nestjs/common';
import { DealerEntity, ItemEntity } from '@shareable/database/entities';
import {
  DealerOrderRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import {
  DealerOrderStatusEnum,
  SyncRemarks,
  SyncStatus,
  SyncTable,
} from '@shareable/enum';
import { AuthRequest } from '@shareable/interface';
import { Logger } from '@shareable/logger';
import {
  GetFiltersResDto,
  GetOrderDataDto,
  GetOrderListResDto,
  GetOrdersResDto,
} from './dto/res';
import { GetOrdersReqDto, GetQueryDto } from './dto/req';
import { Workbook } from 'exceljs';
import { Response } from 'express';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';

@Injectable()
export class OrdersService {
  constructor(
    private readonly ordersRepository: DealerOrderRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
  ) {}

  private isValidDate(dateString: string): boolean {
    if (!/^\d{2}-\d{2}-\d{4}$/.test(dateString)) return false;

    const [day, month, year] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day);

    return (
      date.getDate() === day &&
      date.getMonth() === month - 1 &&
      date.getFullYear() === year
    );
  }

  private selectedColumn = [
    'orders.orderNumber AS orderNumber',
    'billingParty.partyName AS billingPartyName',
    'orders.orderRefNumber AS orderRefNumber',
    'party.partyName AS partyName',
    'party.address AS address',
    'orders.orderDate AS orderDate',
    'orders.orderStatus AS status',
    'partyGroup.groupName AS partyGroup',
    'item.itemName AS itemName',
    'orders.lotNumber AS lotNumber',
    'grade.gradeName AS grade',
    'subGrade.subGradeName AS subGrade',
    'orders.boxPieces AS boxPieces',
    'orders.itemQuantity AS quantityInKgs',
    'orders.copsPieces AS copsCheese',
    'orders.itemRate AS rate',
    'orders.orderRemark AS remark',
    'orders.itemDesign AS design',
    'orders.itemColor AS color',
    'orders.shadeName AS shade',
    'orders.beamEnds AS ends',
    'orders.beamWidth AS width',
    'orders.beamLength AS length',
  ];

  private excelColumns = [
    { header: 'SR. NO.', key: 'srNo', width: 10 },
    { header: 'CODE', key: 'orderNumber', width: 20 },
    { header: 'BILLING PARTY NAME', key: 'billingPartyName', width: 20 },
    { header: 'ORDER REF NUMBER', key: 'orderRefNumber', width: 20 },
    { header: 'PARTY GROUP', key: 'partyGroup', width: 20 },
    { header: 'PARTY NAME', key: 'partyName', width: 20 },
    { header: 'ADDRESS', key: 'address', width: 20 },
    { header: 'ITEM NAME', key: 'itemName', width: 20 },
    { header: 'LOT NUMBER', key: 'lotNumber', width: 20 },
    { header: 'GRADE', key: 'grade', width: 20 },
    { header: 'SUB GRADE', key: 'subGrade', width: 20 },
    { header: 'PIECES/BOX', key: 'boxPieces', width: 20 },
    { header: 'QUANTITY IN KGS', key: 'quantityInKgs', width: 20 },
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

  private getOrderListFnc(manufacturerCode: string | number) {
    try {
      const qb = this.ordersRepository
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

  async getFilters(req: AuthRequest): Promise<GetFiltersResDto> {
    try {
      const manufacturerCode = String(req?.user?.id);
      const [itemData, dealerData] = await Promise.all([
        this.ordersRepository
          .createQueryBuilder('orders')
          .where('orders.manufacturerCode = :manufacturerCode', {
            manufacturerCode: manufacturerCode,
          })
          .groupBy('orders.itemCode')
          .leftJoin(
            ItemEntity,
            'item',
            'orders.itemCode = item.itemCode AND orders.manufacturerCode = item.manufacturerCode',
          )
          .select(['orders.itemCode AS itemCode', 'item.itemName AS itemName'])
          .addGroupBy('item.itemName')
          .getRawMany(),
        this.ordersRepository
          .createQueryBuilder('orders')
          .where('orders.manufacturerCode = :manufacturerCode', {
            manufacturerCode: manufacturerCode,
          })
          .groupBy('orders.dealerCode')
          .leftJoin(
            DealerEntity,
            'dealer',
            'orders.dealerCode = dealer.dealerCode',
          )
          .select([
            'orders.dealerCode AS dealerCode',
            'dealer.dealerName AS dealerName',
          ])
          .addGroupBy('dealer.dealerName')
          .getRawMany(),
      ]);

      const statusData = Object.entries(DealerOrderStatusEnum).map(
        ([key, value]) => ({
          key: key.charAt(0).toUpperCase() + key.slice(1).toLowerCase(),
          value,
        }),
      );

      return {
        itemData,
        dealerData,
        statusData,
      };
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      throw error;
    }
  }

  async getList(
    req: AuthRequest,
    query: GetQueryDto,
  ): Promise<GetOrderListResDto> {
    try {
      const manufacturerCode = req.user.id;
      const { itemCode, dealerCode, status, page, limit, search, sort, order } =
        query;
      const qb = this.getOrderListFnc(manufacturerCode);

      if (itemCode) {
        qb.andWhere('orders.itemCode = :itemCode', {
          itemCode,
        });
      }

      if (dealerCode) {
        qb.andWhere('orders.dealerCode = :dealerCode', {
          dealerCode,
        });
      }

      if (status) {
        qb.andWhere('orders.orderStatus = :status', {
          status,
        });
      }

      if (search) {
        qb.andWhere(
          '(LOWER(orders.orderNumber) LIKE LOWER(:search) OR LOWER(billingParty.partyName) LIKE LOWER(:search))',
          {
            search: `%${search}%`,
          },
        );
      }

      const sorting = sort ? `orders.${sort}` : 'createdAt';

      const total = await qb.getCount();
      const data = await qb
        .orderBy(sorting, order as 'ASC' | 'DESC')
        .offset((Number(page) - 1) * Number(limit))
        .limit(Number(limit))
        .getRawMany();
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

  async exportOrderListToExcel(req: AuthRequest, res: Response): Promise<void> {
    try {
      const manufacturerCode = req.user.id;
      const qb = this.getOrderListFnc(manufacturerCode);

      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Orders list');
      worksheet.columns = this.excelColumns;

      // Execute query
      const rawData = await qb.orderBy('orders.createdAt', 'DESC').getRawMany();
      rawData.forEach((item, index) => {
        worksheet.addRow({
          ...item,
          srNo: index + 1,
        });
      });

      // Save workbook to file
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

      await workbook.xlsx.write(res);
    } catch (error) {
      Logger.error(error.message, error, 'exportOrderListToExcel');
      throw error;
    }
  }

  async getOrders(query: GetOrdersReqDto): Promise<GetOrdersResDto> {
    const { from_date, to_date, manufacturer_code, status } = query;

    if (!this.isValidDate(from_date)) {
      return {
        status: 0,
        data: null,
        error: 'Invalid date from_date',
      };
    }
    if (!this.isValidDate(to_date)) {
      return {
        status: 0,
        data: null,
        error: 'Invalid date to_date',
      };
    }

    const manufacturer = await this.manufacturerRepository.findOne({
      where: { manufacturerCode: manufacturer_code },
    });

    if (!manufacturer) {
      return {
        status: 0,
        data: null,
        error: 'Invalid manufacturer code',
      };
    }
    try {
      const parseDate = (date: string, isEnd = false) => {
        const [day, month, year] = date.split('-').map(Number);
        return isEnd
          ? new Date(year, month - 1, day, 23, 59, 59, 999)
          : new Date(year, month - 1, day, 0, 0, 0, 0);
      };

      const startDate = parseDate(from_date);
      const endDate = parseDate(to_date, true);

      if (startDate > endDate) {
        return {
          status: 0,
          data: null,
          error: 'Invalid date range (from_date should be before to_date)',
        };
      }

      const orders = await this.ordersRepository
        .createQueryBuilder('order')
        .where('order.manufacturerCode = :manufacturerCode', {
          manufacturerCode: manufacturer_code,
        })
        .andWhere('order.orderStatus = :status', { status })
        .andWhere('order.orderDate  BETWEEN :startDate AND :endDate', {
          startDate,
          endDate,
        })
        .getMany();

      const orderData: GetOrderDataDto[] = orders.map((order) => ({
        ID: order.id,
        MNF_CODE: order.manufacturerCode,
        CUS_CODE: order.dealerCode,
        BLG_PRTY_ID: order.billingPartyId,
        ORD_NMBR: order.orderNumber,
        ORD_DATE: order.orderDate,
        ITM_CODE: order.itemCode,
        ITM_LOTN: order.lotNumber,
        ITM_GRAD: order.itemGrade,
        SUB_GCOD: order.subGradeCode,
        ITM_PCES: order.boxPieces,
        ITM_QNTY: order.itemQuantity,
        COP_PCES: order.copsPieces,
        ITM_RATE: order.itemRate,
        MRP_RATE: order.mrpRate,
        ITM_AMNT: order.itemAmount,
        ENT_DATE: order.entryDate,
        ORD_STAT: order.orderStatus as DealerOrderStatusEnum,
        APP_DATE: order.approvalDate,
        ORD_REMA: order.orderRemark,
        ORD_NMB1: order.orderNumber1,
        GRP_CODE: order.groupCode,
        ADR_CODE: order.partyCode,
        ORD_REFN: order.orderRefNumber,
        APP_STAT: order.approvalStatus,
        APP_BYNM: order.approvedByName,
        APP_QNTY: order.approvedQuantity,
        AGE_PERC: order.agePercentage,
        ITM_DEGN: order.itemDesign,
        ITM_COLN: order.itemColor,
        SHD_NAME: order.shadeName,
        BEM_ENDS: order.beamEnds,
        BEM_WDTH: order.beamWidth,
        BEM_LNTH: order.beamLength,
        CREATED_AT: order.createdAt,
        UPDATED_AT: order.updatedAt,
      }));

      await this.syncThirdPartyService.thirdPartySyncStatus(
        manufacturer_code,
        SyncTable.DEALER_ORDER,
        SyncStatus.SUCCESS,
        SyncRemarks.GET,
      );
      return {
        status: 1,
        data: {
          version: 'v1',
          table_name: 'DLR_ORDR',
          cloud_code: manufacturer_code,
          data: orderData,
        },
        error: '',
      };
    } catch (error) {
      Logger.error(error.message, error, 'OrdersService');
      return {
        status: 0,
        data: null,
        error: 'Invalid date range or missing required parameters',
      };
    }
  }
}
