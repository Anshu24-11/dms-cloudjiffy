import { Injectable } from '@nestjs/common';
import {
  PaymentTermRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { SyncRemarks } from '@shareable/enum/sync-remarks.enum';
import {
  PaymentTermDataDto,
  SyncPaymentTermReqDto,
  PaymentTermListReqDto,
} from './dto/req';
import { SyncPaymentTermResDto, PaymentTermListResDto } from './dto/res';
import { AuthRequest } from '@shareable/interface';
import { Workbook } from 'exceljs';
import { Response as ExpressResponse } from 'express';
import { Logger } from '@shareable/logger';
import { SyncStatus, SyncTable } from '@shareable/enum';
import {
  buildSyncErrorResponse,
  getSyncErrorMessage,
  parseBulkUpsertError,
} from '@shareable/utils';

@Injectable()
export class PaymentTermService {
  constructor(
    private readonly paymentTermRepository: PaymentTermRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
  ) {}

  async syncPaymentTerms(
    dto: SyncPaymentTermReqDto,
  ): Promise<SyncPaymentTermResDto> {
    const { cloud_code, data } = dto;

    const manufacturer = await this.manufacturerRepository.findOne({
      where: { manufacturerCode: cloud_code },
    });

    if (!manufacturer) {
      return {
        status: 0,
        data: '',
        error: `Manufacturer with code '${cloud_code}' not found`,
        errors: [
          {
            field: 'cloud_code',
            message: `Manufacturer with code '${cloud_code}' not found`,
          },
        ],
      };
    }

    if (!data?.length) {
      return {
        status: 1,
        data: {
          record_count: 0,
          PAY_CODE: [],
        },
        error: '',
      };
    }

    const paymentTermsToUpsert = data.map((item) => ({
      id: `${cloud_code}_${item?.PAY_CODE}`,
      manufacturerCode: cloud_code,
      paymentCode: item?.PAY_CODE,
      paymentName: item?.PAY_NAME,
      paymentPercentage: item?.PAY_PERC,
      paymentType: item?.PAY_TYPE,
      dueDays: item?.DUE_DAYS,
    }));

    try {
      await this.paymentTermRepository.upsert(paymentTermsToUpsert, ['id']);
    } catch (error) {
      Logger.error(
        getSyncErrorMessage(error),
        'PaymentTermService.syncPaymentTerms',
      );
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'PAY_CODE',
          itemDataDtoClass: PaymentTermDataDto,
          getIdentifier: (index) =>
            data[index]?.PAY_CODE !== undefined
              ? String(data[index].PAY_CODE)
              : undefined,
        }),
        'PAY_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.PAYMENT_TERM,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: paymentTermsToUpsert.length,
        PAY_CODE: paymentTermsToUpsert.map((p) => p.paymentCode),
      },
      error: '',
    };
  }

  async exportPaymentTerms(res: ExpressResponse, req: AuthRequest) {
    try {
      const manufacturerCode = req.user.id.toString();
      const paymentTerms = await this.paymentTermRepository.find({
        where: { manufacturerCode },
      });

      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Payment Terms');

      worksheet.columns = [
        { header: 'SR. NO.', key: 'srNo', width: 10 },
        { header: 'PAYMENT CODE', key: 'paymentCode', width: 15 },
        { header: 'PAYMENT NAME', key: 'paymentName', width: 30 },
        { header: 'PAYMENT PERCENTAGE', key: 'paymentPercentage', width: 20 },
        { header: 'PAYMENT TYPE', key: 'paymentType', width: 15 },
        { header: 'DUE DAYS', key: 'dueDays', width: 10 },
      ];

      paymentTerms.forEach((p, index) => {
        worksheet.addRow({
          srNo: index + 1,
          paymentCode: p.paymentCode,
          paymentName: p.paymentName,
          paymentPercentage: p.paymentPercentage,
          paymentType: p.paymentType,
          dueDays: p.dueDays,
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      const fileName = `PaymentTerms_${new Date()
        .toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' })
        .replace(' ', 'T')
        .replace(/:/g, '-')}.xlsx`;

      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${fileName}"`,
      );

      res.setHeader('Access-Control-Expose-Headers', 'content-disposition');

      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      Logger.error('Error exporting payment terms to Excel', error);
      throw error;
    }
  }

  async getPaymentTermsList(
    query: PaymentTermListReqDto,
    req: AuthRequest,
  ): Promise<PaymentTermListResDto> {
    const manufacturerCode = String(req.user.id);
    const { search, page, limit } = query;
    const pageNum = page || 1;
    const limitNum = limit || 10;

    const skip = (pageNum - 1) * limitNum;
    const queryBuilder = this.paymentTermRepository
      .createQueryBuilder('paymentTerm')
      .where('paymentTerm.manufacturerCode = :manufacturerCode', {
        manufacturerCode,
      });

    if (search) {
      queryBuilder.andWhere('LOWER(paymentTerm.paymentName) LIKE :search', {
        search: `%${search.toLowerCase()}%`,
      });
    }

    queryBuilder.orderBy('paymentTerm.createdAt', 'DESC');
    queryBuilder.skip(skip).take(limitNum);

    const [data, total] = await queryBuilder.getManyAndCount();

    return {
      isError: false,
      message: 'List of Payment Terms fetched successfully',
      data,
      meta: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    };
  }
}
