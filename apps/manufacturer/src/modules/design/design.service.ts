import { Injectable } from '@nestjs/common';
import {
  DesignRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { SyncRemarks } from '@shareable/enum/sync-remarks.enum';
import { DesignDataDto, SyncDesignReqDto } from './dto/req';
import { DesignListResDto, SyncDesignResDto } from './dto/res';
import { DesignListReqDto } from './dto/req/design-list-req.dto';
import { Response } from 'express';
import { Workbook } from 'exceljs';
import { AuthRequest } from '@shareable/interface';
import { Logger } from '@shareable/logger';
import { SyncStatus, SyncTable } from '@shareable/enum';
import {
  buildSyncErrorResponse,
  getSyncErrorMessage,
  parseBulkUpsertError,
} from '@shareable/utils';

@Injectable()
export class DesignService {
  constructor(
    private readonly designRepository: DesignRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
  ) {}

  async syncDesigns(dto: SyncDesignReqDto): Promise<SyncDesignResDto> {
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
          DEG_CODE: [],
        },
        error: '',
      };
    }

    const designsToUpsert = data.map((design) => ({
      id: `${cloud_code}_${design.DEG_CODE}`,
      manufacturerCode: cloud_code,
      designCode: design?.DEG_CODE,
      designDescription: design?.DEG_DESC,
      designRate: design?.DEG_RATE,
      lastDate: design?.LST_DATE,
    }));

    try {
      await this.designRepository.upsert(designsToUpsert, ['id']);
    } catch (error) {
      Logger.error(getSyncErrorMessage(error), 'DesignService.syncDesigns');
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'DEG_CODE',
          itemDataDtoClass: DesignDataDto,
          getIdentifier: (index) =>
            data[index]?.DEG_CODE !== undefined
              ? String(data[index].DEG_CODE)
              : undefined,
        }),
        'DEG_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.DESIGN_MASTER,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: designsToUpsert.length,
        DEG_CODE: designsToUpsert.map((design) => design.designCode),
      },
      error: '',
    };
  }

  async getDesignList(
    dto: DesignListReqDto,
    req: AuthRequest,
  ): Promise<DesignListResDto> {
    try {
      const manufacturerCode = req.user.id;
      const { search, page, limit } = dto;
      const pageNum = Number(page) || 1;
      const limitNum = Number(limit) || 10;
      const skip = (pageNum - 1) * limitNum;
      const queryBuilder = this.designRepository
        .createQueryBuilder('design')
        .where('design.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        });

      queryBuilder.select(['design.designCode AS "designNumber"']);

      if (search) {
        queryBuilder.andWhere('LOWER(design.designCode) LIKE LOWER(:search)', {
          search: `%${search}%`,
        });
      }

      const total = await queryBuilder.getCount();
      queryBuilder.offset(skip).limit(limitNum);
      const data = await queryBuilder.getRawMany();
      return {
        isError: false,
        message: 'List of Designs fetched successfully',
        data,
        meta: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
        },
      };
    } catch (error) {
      Logger.error(
        'Error fetching design list',
        error.message,
        'DesignService',
      );
      throw error;
    }
  }

  async getDesignListExcel(req: AuthRequest, res: Response): Promise<void> {
    try {
      const manufacturerCode = req.user.id;
      const queryBuilder = this.designRepository
        .createQueryBuilder('design')
        .where('design.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        })
        .select('design.designCode');
      const designs = await queryBuilder.getMany();
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Designs');

      worksheet.columns = [
        { header: 'SR. NO.', key: 'srNo', width: 10 },
        { header: 'DESIGN NUMBER', key: 'designCode', width: 20 },
      ];

      designs.forEach((m, index) => {
        worksheet.addRow({
          srNo: index + 1,
          designCode: m.designCode,
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      const fileName = `Design_${new Date()
        .toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' })
        .replace(' ', 'T')
        .replace(/:/g, '-')}.xlsx`;

      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${fileName}"`,
      );

      await workbook.xlsx.write(res);
    } catch (error) {
      Logger.error(
        'Error exporting design list to excel',
        error.message,
        'DesignService',
      );
      throw error;
    }
  }
}
