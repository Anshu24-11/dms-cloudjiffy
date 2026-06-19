import { Injectable } from '@nestjs/common';
import {
  DeliveryOrderRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { AuthRequest } from '@shareable/interface';
import { QueryListReqDto, GetDeliveryOrdersReqDto } from './dto/req';
import {
  GetDeliveryListResDto,
  DeliveryOrderResDto,
  GetDeliveryOrderDataDto,
  DeliveryOrderDto,
} from './dto/res';
import { DealerOrderEntity } from '@shareable/database/entities';
import { Response } from 'express';
import { Workbook } from 'exceljs';
import { Logger } from '@shareable/logger';
import {
  DealerOrderStatusEnum,
  SyncRemarks,
  SyncStatus,
  SyncTable,
} from '@shareable/enum';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class DeliveryOrdersService {
  constructor(
    private readonly deliveryOrderRepository: DeliveryOrderRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
  ) {}

  private getDOListQuery(manufacturerCode: string) {
    return this.deliveryOrderRepository
      .createQueryBuilder('deliveryOrder')
      .where('deliveryOrder.manufacturerCode = :manufacturerCode', {
        manufacturerCode,
      })
      .leftJoin(
        'deliveryOrder.partyGroup',
        'partyGroup',
        'deliveryOrder.groupCode = partyGroup.groupCode AND deliveryOrder.manufacturerCode = partyGroup.manufacturerCode',
      )
      .leftJoin(
        'deliveryOrder.party',
        'party',
        'deliveryOrder.partyCode = party.partyCode AND deliveryOrder.manufacturerCode = party.manufacturerCode',
      )
      .leftJoin(
        'deliveryOrder.item',
        'item',
        'deliveryOrder.itemCode = item.itemCode AND deliveryOrder.manufacturerCode = item.manufacturerCode',
      )
      .leftJoin(
        DealerOrderEntity,
        'dealerOrder',
        'deliveryOrder.orderNumber = dealerOrder.orderNumber AND deliveryOrder.manufacturerCode = dealerOrder.manufacturerCode',
      )
      .leftJoin(
        'deliveryOrder.paymentTerm',
        'paymentTerm',
        'deliveryOrder.paymentCode = paymentTerm.paymentCode AND deliveryOrder.manufacturerCode = paymentTerm.manufacturerCode',
      )
      .leftJoin(
        'deliveryOrder.grade',
        'grade',
        'deliveryOrder.itemGrade = grade.gradeCode AND deliveryOrder.manufacturerCode = grade.manufacturerCode',
      )
      .leftJoin(
        'deliveryOrder.subGrade',
        'subGrade',
        'deliveryOrder.subGradeCode = subGrade.subGradeCode AND deliveryOrder.manufacturerCode = subGrade.manufacturerCode',
      );
  }

  private listSelectedColumn = [
    'deliveryOrder.deliveryOrderNumber AS deliveryOrderNumber',
    'deliveryOrder.orderNumber AS orderNumber',
    'partyGroup.groupName AS partyGroup',
    'party.partyName AS partyName',
    'item.itemName AS itemName',
    'deliveryOrder.lotNumber AS lotNumber',
    'deliveryOrder.saleQuantity AS saleQuantityInKgs',
    'deliveryOrder.quantity AS doQuantityInKgs',
    'deliveryOrder.approvedQuantity AS approvedQuantityInKgs',
    'party.address AS address',
    'party.gstNumber AS gst',
    'paymentTerm.paymentName AS paymentTerms',
    'deliveryOrder.mrpRate AS listPrice',
    'dealerOrder.itemRate AS rate',
    'deliveryOrder.basicRate AS basicRate',
    'deliveryOrder.netRate AS netRate',
    'deliveryOrder.advancedReceived AS advanceReceived',
    'grade.gradeName AS grade',
    'subGrade.subGradeName AS subGrade',
    'deliveryOrder.boxPieces AS boxPieces',
    'deliveryOrder.copsPieces AS copsCheese',
    'deliveryOrder.billDate AS doDateAndTime',
    'deliveryOrder.billRemark AS remark',
    'dealerOrder.orderDate AS orderDate',
    'deliveryOrder.approvalStatus AS status',
  ];

  private columns = [
    { header: 'SR.NO', key: 'SrNo', width: 10 },
    {
      header: 'DELIVERY ORDER NUMBER',
      key: 'deliveryOrderNumber',
      width: 20,
    },
    { header: 'ORDER NUMBER', key: 'orderNumber', width: 20 },
    { header: 'PARTY GROUP', key: 'partyGroup', width: 20 },
    { header: 'PARTY NAME', key: 'partyName', width: 25 },
    { header: 'ITEM NAME', key: 'itemName', width: 25 },
    { header: 'LOT NUMBER', key: 'lotNumber', width: 15 },
    {
      header: 'APPROVED QUANTITY (KGS)',
      key: 'approvedQuantityInKgs',
      width: 20,
    },
    { header: 'SALE QUANTITY (KGS)', key: 'saleQuantityInKgs', width: 20 },
    { header: 'DO QUANTITY (KGS)', key: 'doQuantityInKgs', width: 20 },
    {
      header: 'BALANCE QUANTITY (KGS)',
      key: 'balanceQuantityInKgs',
      width: 20,
    },
    { header: 'ADDRESS', key: 'address', width: 30 },
    { header: 'PAYMENT TERMS', key: 'paymentTerms', width: 20 },
    { header: 'LIST PRICE', key: 'listPrice', width: 15 },
    { header: 'RATE', key: 'rate', width: 15 },
    { header: 'BASIC RATE', key: 'basicRate', width: 15 },
    { header: 'NET RATE', key: 'netRate', width: 15 },
    { header: 'ADVANCE RECEIVED', key: 'advanceReceived', width: 18 },
    { header: 'GRADE', key: 'grade', width: 12 },
    { header: 'SUB GRADE', key: 'subGrade', width: 12 },
    { header: 'BOX PIECES', key: 'boxPieces', width: 15 },
    { header: 'COPS CHEESE', key: 'copsCheese', width: 15 },
    { header: 'DO DATE & TIME', key: 'doDateAndTime', width: 22 },
    { header: 'REMARK', key: 'remark', width: 25 },
    { header: 'ORDER DATE', key: 'orderDate', width: 18 },
    { header: 'STATUS', key: 'status', width: 15 },
  ];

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

  async findAll(
    req: AuthRequest,
    query: QueryListReqDto,
  ): Promise<GetDeliveryListResDto> {
    try {
      const manufacturerCode = String(req.user.id);
      const page = Number(query.page);
      const limit = Number(query.limit);
      const queryBuilder = this.getDOListQuery(manufacturerCode);

      if (query.search) {
        queryBuilder.andWhere(
          '(LOWER(deliveryOrder.deliveryOrderNumber) LIKE LOWER(:search) OR LOWER(party.partyName) LIKE LOWER(:search))',
          {
            search: `%${query.search}%`,
          },
        );
      }

      queryBuilder.select(this.listSelectedColumn);

      const total = await queryBuilder.getCount();

      const rawData = await queryBuilder
        .orderBy('deliveryOrder.createdAt', 'DESC')
        .offset((page - 1) * limit)
        .limit(limit)
        .getRawMany();

      const data = rawData.map((item) => ({
        ...item,
        saleQuantityInKgs: Number(item.saleQuantityInKgs),
        balanceQuantityInKgs: Number(
          item.doQuantityInKgs - item.saleQuantityInKgs,
        ),
        doQuantityInKgs: Number(item.doQuantityInKgs),
        approvedQuantityInKgs: Number(item.approvedQuantityInKgs),
        listPrice: Number(item.listPrice),
        rate: Number(item.rate),
        basicRate: Number(item.basicRate),
        netRate: Number(item.netRate),
        advanceReceived: item.advanceReceived === 1,
      }));

      return {
        isError: false,
        message: 'Delivery orders fetched successfully',
        data: plainToInstance(DeliveryOrderDto, data, {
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
      Logger.error(error.message, error, 'DeliveryOrdersService.findAll');
      throw error;
    }
  }

  async exportToExcel(req: AuthRequest, res: Response) {
    try {
      const manufacturerCode = String(req.user.id);
      const queryBuilder = this.getDOListQuery(manufacturerCode);

      queryBuilder.select(this.listSelectedColumn);

      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Delivery Orders List');

      worksheet.columns = this.columns;

      const rawData = await queryBuilder.getRawMany();

      rawData.forEach((item, index) => {
        worksheet.addRow({
          SrNo: index + 1,
          ...item,
          saleQuantityInKgs: Number(item.saleQuantityInKgs),
          balanceQuantityInKgs: Number(
            item.doQuantityInKgs - item.saleQuantityInKgs,
          ),
          doQuantityInKgs: Number(item.doQuantityInKgs),
          approvedQuantityInKgs:
            item.approvedQuantityInKgs === 0
              ? 0
              : Number(item.approvedQuantityInKgs),
          listPrice: Number(item.listPrice),
          rate: Number(item.rate),
          basicRate: Number(item.basicRate),
          netRate: Number(item.netRate),
          advanceReceived: item.advanceReceived === 1,
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );

      const fileName = `Delivery_Orders_${new Date()
        .toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' })
        .replace(' ', 'T')
        .replace(/:/g, '-')}.xlsx`;

      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${fileName}"`,
      );
      await workbook.xlsx.write(res);
    } catch (error) {
      Logger.error(error.message, error, 'DeliveryOrdersService.exportToExcel');
      throw error;
    }
  }

  async getDeliveryOrders(
    query: GetDeliveryOrdersReqDto,
  ): Promise<DeliveryOrderResDto> {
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

      const orders = await this.deliveryOrderRepository
        .createQueryBuilder('order')
        .where('order.manufacturerCode = :manufacturerCode', {
          manufacturerCode: manufacturer_code,
        })
        .andWhere('order.approvalStatus = :status', { status })
        .andWhere('order.billDate BETWEEN :startDate AND :endDate', {
          startDate,
          endDate,
        })
        .getMany();

      const orderData: GetDeliveryOrderDataDto[] = orders.map((order) => ({
        ID: order.id,
        MNF_CODE: order.manufacturerCode,
        BLG_PRTY_ID: order.billingPartyId,
        BIL_DATE: order.billDate,
        BIL_NMBR: order.deliveryOrderNumber,
        GRP_CODE: order.groupCode,
        ADR_CODE: order.partyCode,
        ITM_CODE: order.itemCode,
        ORD_NMBR: order.orderNumber,
        ORD_DATE: order.orderDate,
        SCH_QNTY: order.quantity,
        BAL_QNTY: order.balanceQuantity,
        SCH_PCES: order.boxPieces,
        ORD_ID: order.orderId,
        ORD_RATE: order.orderRate,
        LOT_NMBR: order.lotNumber,
        ITM_GRAD: order.itemGrade,
        ITM_RATE: order.itemRate,
        SUB_GCOD: order.subGradeCode,
        PAY_CODE: order.paymentCode,
        COM_REQD: order.advancedReceived,
        APP_DATE: order.approvalDate,
        APP_BYNM: order.approvedByName,
        APP_QNTY: order.approvedQuantity,
        APP_REMA: order.approvalRemark,
        BIL_REMA: order.billRemark,
        COP_PCES: order.copsPieces,
        PDS_COMP: order.pdsCompany,
        PDS_BRAN: order.pdsBranch,
        PDS_TRAN: order.pdsTransaction,
        PDS_QNTY: order.saleQuantity,
        BIL_NMB1: order.billNumber1,
        CLN_NMBR: order.challanNumber,
        CLN_DATE: order.challanDate,
        DSP_QNTY: order.dspQuantity,
        EWY_NMBR: order.ewayBillNumber,
        EWY_DATE: order.ewayBillDate,
        VEH_NMBR: order.vehicleNumber,
        LRN_NMBR: order.lrNumber,
        LRN_DATE: order.lrDate,
        EIN_NMBR: order.eInvoiceNumber,
        CUS_CODE: order.dealerCode,
        BAS_RATE: order.basicRate,
        MRP_RATE: order.mrpRate,
        SCH_RATE: order.netRate,
        APP_STAT: order.approvalStatus as DealerOrderStatusEnum,
        CREATED_AT: order.createdAt,
        UPDATED_AT: order.updatedAt,
      }));

      await this.syncThirdPartyService.thirdPartySyncStatus(
        manufacturer_code,
        SyncTable.DELIVERY_ORDER,
        SyncStatus.SUCCESS,
        SyncRemarks.GET,
      );

      return {
        status: 1,
        data: {
          version: 'v1',
          table_name: 'DLR_SCHT',
          cloud_code: manufacturer_code,
          data: orderData,
        },
        error: '',
      };
    } catch (error) {
      Logger.error(error.message, error, 'DeliveryOrderService');
      return {
        status: 0,
        data: null,
        error: 'Invalid date range or missing required parameters',
      };
    }
  }
}
