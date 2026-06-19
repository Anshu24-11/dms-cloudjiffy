import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  DealerOrderRepository,
  DeliveryOrderRepository,
  PaymentTermRepository,
  ManufacturerRepository,
  DealerRepository,
} from '@shareable/database/repository';
import {
  DoDataResDto,
  OrderDropdownResDto,
  OrderDetailResDto,
  CreateDeliveryOrderResDto,
  PaymentTermsDropdownResDto,
  GetDeliveryListResDto,
  DeliveryOrderDto,
  UpdatedDeliveryOrderResDto,
} from './dto/res';
import { Logger } from '@shareable/logger';
import { DeliveryOrderStatusEnum } from '@shareable/enum';
import {
  CreateDeliveryOrderDto,
  DeliveryOrderListReqDto,
  UpdateDeliveryOrderDto,
} from './dto/req';
import { WhatsAppService } from '@shareable/modules/whatsapp/whatsapp.service';
import { DealerOrderEntity } from '@shareable/database/entities';
import { plainToInstance } from 'class-transformer';
import { Response } from 'express';
import { Workbook } from 'exceljs';

@Injectable()
export class DeliveryOrdersService {
  constructor(
    private readonly orderRepository: DealerOrderRepository,
    private readonly deliveryOrderRepository: DeliveryOrderRepository,
    private readonly paymentTermRepository: PaymentTermRepository,
    private readonly dealerRepository: DealerRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly whatsappService: WhatsAppService,
  ) {}

  private getDOListQuery(manufacturerCode: string, dealerCode: string) {
    return this.deliveryOrderRepository
      .createQueryBuilder('deliveryOrder')
      .where(
        'deliveryOrder.manufacturerCode = :manufacturerCode AND deliveryOrder.dealerCode = :dealerCode',
        {
          manufacturerCode,
          dealerCode,
        },
      )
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

  async orderNumberDropdown(
    manufacturerCode: string,
    dealerCode: string,
  ): Promise<OrderDropdownResDto[]> {
    const queryBuilder = this.orderRepository.createQueryBuilder('order');
    const result = await queryBuilder
      .select(['order.orderNumber', 'order.id'])
      .where(
        'order.manufacturerCode = :manufacturerCode AND order.dealerCode = :dealerCode',
        {
          manufacturerCode,
          dealerCode,
        },
      )
      .getMany();

    return result;
  }

  async orderDetails(
    manufacturerCode: string,
    dealerCode: string,
    orderNumber: string,
  ): Promise<OrderDetailResDto> {
    try {
      const id = `${manufacturerCode}_${dealerCode}/${orderNumber}`;
      const queryBuilder = this.orderRepository.createQueryBuilder('order');

      const baseQuery = () =>
        this.deliveryOrderRepository
          .createQueryBuilder('do')
          .where('do.dealerCode = :dealerCode', { dealerCode })
          .andWhere('do.manufacturerCode = :manufacturerCode', {
            manufacturerCode,
          })
          .andWhere('do.orderNumber = :orderNumber', {
            orderNumber: `${dealerCode}/${orderNumber}`,
          });

      const [
        raw,
        saleQuantityResult,
        doQuantityResult,
        scheduledQuantityResult,
      ] = await Promise.all([
        queryBuilder
          .where('order.id = :id', { id })
          .leftJoinAndSelect('order.billingParty', 'billingParty')
          .leftJoinAndSelect(
            'order.item',
            'item',
            'order.manufacturerCode = item.manufacturerCode',
          )
          .leftJoinAndSelect(
            'order.lot',
            'lot',
            'order.manufacturerCode = lot.manufacturerCode',
          )
          .leftJoinAndSelect(
            'order.partyGroup',
            'partyGroup',
            'order.manufacturerCode = partyGroup.manufacturerCode',
          )
          .leftJoinAndSelect(
            'order.party',
            'party',
            'order.manufacturerCode = party.manufacturerCode',
          )
          .leftJoinAndSelect(
            'item.hsn',
            'hsn',
            'item.manufacturerCode = hsn.manufacturerCode',
          )
          .getOne(),

        // Sum of pdsQuantity where pdsTransaction is NOT NULL
        baseQuery()
          .select('COALESCE(SUM(do.saleQuantity), 0)', 'total')
          .andWhere('do.pdsTransaction IS NOT NULL')
          .getRawOne<{ total: string }>(),

        // Sum of all quantities (doQuantity)
        baseQuery()
          .select('COALESCE(SUM(do.quantity), 0)', 'total')
          .getRawOne<{ total: string }>(),

        // Sum of quantity where pdsTransaction IS NULL and approvalStatus != 'R'
        baseQuery()
          .select('COALESCE(SUM(do.quantity), 0)', 'total')
          .andWhere('do.pdsTransaction IS NULL')
          .andWhere('do.approvalStatus != :approvalStatus', {
            approvalStatus: DeliveryOrderStatusEnum.REJECTED,
          })
          .getRawOne<{ total: string }>(),
      ]);

      if (!raw) {
        throw new NotFoundException(
          `Order not found for the Order Number: ${dealerCode}/${orderNumber}`,
        );
      }

      const saleQuantity = Number(saleQuantityResult?.total || 0);
      const doQuantity = Number(doQuantityResult?.total || 0);
      const scheduledQuantity = Number(scheduledQuantityResult?.total || 0);
      const approvedQuantity = Number(raw?.approvedQuantity || 0);
      const balanceQuantity =
        approvedQuantity - (scheduledQuantity + saleQuantity);

      const result = {
        ...raw,
        billingParty: {
          id: raw?.billingParty?.id,
          partyName: raw?.billingParty?.partyName,
        },
        item: {
          itemCode: raw?.item?.itemCode,
          itemName: raw?.item?.itemName,
        },
        gstRate: Number(raw?.item?.hsn?.gstRate),
        lot: {
          lotNumber: raw?.lot?.lotNumber,
        },
        partyGroup: {
          groupCode: raw?.partyGroup?.groupCode,
          groupName: raw?.partyGroup?.groupName,
        },
        party: {
          partyCode: raw?.party?.partyCode,
          partyName: raw?.party?.partyName,
          partyAddress: raw?.party?.address,
        },
        saleQuantity: saleQuantity,
        doQuantity: doQuantity,
        balanceQuantity: balanceQuantity,
      };

      return result as unknown as OrderDetailResDto;
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  async createDeliveryOrder(
    dto: CreateDeliveryOrderDto,
    dealerCode: string,
    manufacturerCode: string,
  ): Promise<CreateDeliveryOrderResDto> {
    try {
      if (dto.orderNumber) {
        const order = await this.orderRepository.findOne({
          where: {
            orderNumber: dto.orderNumber,
            dealerCode,
            manufacturerCode,
          },
        });
        if (!order) {
          throw new BadRequestException('Invalid order number');
        }
      }

      const lastOrder = await this.deliveryOrderRepository
        .createQueryBuilder('deliveryOrder')
        .where('deliveryOrder.dealerCode = :dealerCode', { dealerCode })
        .orderBy('deliveryOrder.createdAt', 'DESC')
        .getOne();

      // Dealer-wise sequence
      const nextSequence = lastOrder ? lastOrder.billNumber1 + 1 : 1;

      const deliveryOrderNumber = `${dealerCode}/${nextSequence}`;
      const payload = {
        ...dto,
        manufacturerCode,
        dealerCode,
        deliveryOrderNumber,
        billNumber1: nextSequence,
        approvalStatus: DeliveryOrderStatusEnum.PENDING,
        billDate: new Date(),
      };

      const deliveryOrder = this.deliveryOrderRepository.create(payload);

      const savedOrder = await this.deliveryOrderRepository.save(deliveryOrder);

      const [dealer, manufacturer] = await Promise.all([
        this.dealerRepository.findOne({
          where: { dealerCode },
          select: ['dealerName'],
        }),
        this.manufacturerRepository.findOne({
          where: { manufacturerCode },
          select: ['whatsappNumber', 'contactPerson', 'manufacturerName'],
        }),
      ]);

      // send WhatsApp to manufacturer
      if (
        manufacturer?.whatsappNumber &&
        manufacturer?.whatsappNumber?.trim()
      ) {
        const d = new Date();
        const formattedOrderDate = [
          d.getDate().toString().padStart(2, '0'),
          (d.getMonth() + 1).toString().padStart(2, '0'),
          d.getFullYear(),
        ].join('-');

        this.whatsappService
          .sendDeliveryOrderCreated(manufacturer.whatsappNumber, {
            contactPerson: manufacturer.contactPerson || '',
            dealerName: dealer?.dealerName || '',
            orderNumber: savedOrder.orderNumber || '',
            deliveryOrderNumber: savedOrder.deliveryOrderNumber,
            deliveryOrderDate: formattedOrderDate,
            deliveryOrderQuantity: String(savedOrder.quantity ?? ''),
            manufacturerName: manufacturer.manufacturerName || '',
          })
          .catch((err) => {
            Logger.error(
              `Failed delivery order WhatsApp send to Manufacturer(${manufacturerCode}) ${savedOrder.deliveryOrderNumber}: ${
                err?.response?.data?.error?.message || err.message
              }`,
              err?.stack,
              'DeliveryOrdersService.createDeliveryOrder',
            );
          });
      }
      return savedOrder;
    } catch (error) {
      Logger.error(error.message, error.stack, 'DeliveryOrdersService');
      throw error;
    }
  }

  async paymentTermsDropdown(
    manufacturerCode: string,
  ): Promise<PaymentTermsDropdownResDto[]> {
    try {
      const paymentDoc = await this.paymentTermRepository.find({
        select: ['paymentCode', 'paymentName', 'paymentPercentage'],
        where: {
          manufacturerCode,
        },
      });

      return paymentDoc;
    } catch (error) {
      Logger.error(error.message, error.stack, 'DeliveryOrdersService');
      throw error;
    }
  }

  async deliveryOrderList(
    manufacturerCode: string,
    dealerCode: string,
    query: DeliveryOrderListReqDto,
  ): Promise<GetDeliveryListResDto> {
    try {
      const page = Number(query.page);
      const limit = Number(query.limit);
      const queryBuilder = this.getDOListQuery(manufacturerCode, dealerCode);
      queryBuilder.select(this.listSelectedColumn);

      if (query.search) {
        queryBuilder.andWhere(
          '(LOWER(deliveryOrder.deliveryOrderNumber) LIKE LOWER(:search) OR LOWER(party.partyName) LIKE LOWER(:search))',
          {
            search: `%${query.search}%`,
          },
        );
      }

      const total = await queryBuilder.getCount();

      const dataMap = await queryBuilder
        .orderBy('deliveryOrder.createdAt', 'DESC')
        .offset((page - 1) * limit)
        .limit(limit)
        .getRawMany();

      const data = dataMap.map((item) => {
        return {
          ...item,
          saleQuantityInKgs: Number(item.saleQuantityInKgs),
          doQuantityInKgs: Number(item.doQuantityInKgs),
          balanceQuantityInKgs: Number(
            item.doQuantityInKgs - item.saleQuantityInKgs,
          ),
          approvedQuantityInKgs: Number(item.approvedQuantityInKgs),
          listPrice: Number(item.listPrice),
          rate: Number(item.rate),
          basicRate: Number(item.basicRate),
          netRate: Number(item.netRate),
          advanceReceived: item.advanceReceived === 1,
          boxPieces: Number(item.boxPieces),
          copsCheese: Number(item.copsCheese),
        };
      });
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
      Logger.error(
        error.message,
        error,
        'DeliveryOrdersService.getDeliveryOrderList',
      );
      throw error;
    }
  }

  async updateDeliveryOrder(
    manufacturerCode: string,
    dealerCode: string,
    id: string,
    dto: UpdateDeliveryOrderDto,
  ): Promise<UpdatedDeliveryOrderResDto> {
    try {
      const deliveryOrderID = `${manufacturerCode}_${dealerCode}/${id}`;
      const deliveryOrder = await this.deliveryOrderRepository.findOne({
        where: {
          manufacturerCode,
          dealerCode,
          id: deliveryOrderID,
        },
      });

      if (!deliveryOrder) {
        throw new NotFoundException('Delivery order not found');
      }

      // Merge dto fields into the existing entity so the id is preserved
      Object.assign(deliveryOrder, dto);

      const updatedDeliveryOrder =
        await this.deliveryOrderRepository.save(deliveryOrder);

      return updatedDeliveryOrder;
    } catch (error) {
      Logger.error(
        error.message,
        error,
        'DeliveryOrdersService.updateDeliveryOrder',
      );
      throw error;
    }
  }

  async exportToExcel(
    manufacturerCode: string,
    dealerCode: string,
    res: Response,
  ) {
    try {
      const queryBuilder = this.getDOListQuery(manufacturerCode, dealerCode);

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

  async deliveryOrderDetails(
    manufacturerCode: string,
    dealerCode: string,
    id: string,
  ): Promise<DoDataResDto> {
    try {
      const deliveryOrderID = `${manufacturerCode}_${dealerCode}/${id}`;
      const queryBuilder = this.deliveryOrderRepository
        .createQueryBuilder('deliveryOrder')
        .where('deliveryOrder.id = :id', { id: deliveryOrderID })
        .leftJoinAndSelect(
          'deliveryOrder.lot',
          'lot',
          'deliveryOrder.lotNumber = lot.lotNumber AND deliveryOrder.manufacturerCode = lot.manufacturerCode',
        )
        .leftJoinAndSelect(
          'deliveryOrder.party',
          'party',
          'deliveryOrder.partyCode = party.partyCode AND deliveryOrder.manufacturerCode = party.manufacturerCode',
        )
        .leftJoinAndSelect(
          'deliveryOrder.paymentTerm',
          'paymentTerm',
          'deliveryOrder.paymentCode = paymentTerm.paymentCode AND deliveryOrder.manufacturerCode = paymentTerm.manufacturerCode',
        )
        .leftJoinAndSelect(
          'deliveryOrder.grade',
          'grade',
          'deliveryOrder.itemGrade = grade.gradeCode AND deliveryOrder.manufacturerCode = grade.manufacturerCode',
        )
        .leftJoinAndSelect(
          'deliveryOrder.subGrade',
          'subGrade',
          'deliveryOrder.subGradeCode = subGrade.subGradeCode AND deliveryOrder.manufacturerCode = subGrade.manufacturerCode',
        );

      const raw = await queryBuilder.getOne();

      if (!raw) {
        throw new NotFoundException('Delivery order not found');
      }

      const deliveryOrder = {
        ...raw,
        copsCheese: Number(raw.copsPieces),
        lot: {
          lotNumber: raw?.lot?.lotNumber,
        },

        paymentTerm: {
          paymentTermCode: raw?.paymentTerm?.paymentCode,
          paymentTermName: raw?.paymentTerm?.paymentName,
          paymentPercentage: raw?.paymentTerm?.paymentPercentage,
        },

        party: {
          partyCode: raw?.party?.partyCode,
          partyName: raw?.party?.partyName,
          partyAddress: raw?.party?.address,
        },
        grade: {
          gradeCode: raw?.grade?.gradeCode,
          gradeName: raw?.grade?.gradeName,
        },
        subGrade: {
          subGradeCode: raw?.subGrade?.subGradeCode,
          subGradeName: raw?.subGrade?.subGradeName,
        },
      };

      return deliveryOrder as unknown as DoDataResDto;
    } catch (error) {
      Logger.error(
        error.message,
        error,
        'DeliveryOrdersService.deliveryOrderDetails',
      );
      throw error;
    }
  }
}
