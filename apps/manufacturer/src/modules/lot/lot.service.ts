import { Injectable, NotFoundException } from '@nestjs/common';
import { Response } from 'express';
import {
  LotRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { SyncRemarks } from '@shareable/enum/sync-remarks.enum';
import {
  LotListFeaturesReqDto,
  SyncLotItemDto,
  SyncLotReqDto,
  UpdateLotIsActiveReqDto,
} from './dto/req';
import {
  LotListResDto,
  SyncLotResDto,
  UpdateLotIsActiveResDto,
} from './dto/res';
import { Logger } from '@shareable/logger';
import { AuthRequest } from '@shareable/interface';
import { Workbook } from 'exceljs';
import { SyncStatus, SyncTable } from '@shareable/enum';
import {
  buildSyncErrorResponse,
  getSyncErrorMessage,
  parseBulkUpsertError,
} from '@shareable/utils';

@Injectable()
export class LotService {
  constructor(
    private readonly lotRepository: LotRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
  ) {}

  async syncLots(dto: SyncLotReqDto): Promise<SyncLotResDto> {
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
          LOT_NMBR: [],
        },
        error: '',
      };
    }

    const lotsToUpsert = data.map((lot) => ({
      id: `${cloud_code}_${lot?.LOT_NMBR}`,
      manufacturerCode: cloud_code,
      lotNumber: lot?.LOT_NMBR,
      itemCode: lot?.ITM_CODE,
      isActive: lot?.IS_ACTIVE,
    }));

    try {
      await this.lotRepository.upsert(lotsToUpsert, ['id']);
    } catch (error) {
      Logger.error(getSyncErrorMessage(error), 'LotService.syncLots');
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'LOT_NMBR',
          itemDataDtoClass: SyncLotItemDto,
          getIdentifier: (index) => data[index]?.LOT_NMBR,
        }),
        'LOT_NMBR',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.LOT_MASTER,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: lotsToUpsert.length,
        LOT_NMBR: lotsToUpsert.map((lot) => lot?.lotNumber),
      },
      error: '',
    };
  }

  async getLotList(
    query: LotListFeaturesReqDto,
    res: AuthRequest,
  ): Promise<LotListResDto> {
    try {
      const manufacturerCode = res.user.id;
      const { search, limit, page } = query;

      const limitNum = Number(limit) || 10;
      const pageNum = Number(page) || 1;
      const queryBuilder = this.lotRepository
        .createQueryBuilder('lot')
        .where('lot.MNF_CODE = :manufacturerCode', {
          manufacturerCode,
        });

      // Select specific columns
      queryBuilder
        .select([
          'lot.id AS "id"',
          'lot.LOT_NMBR AS "lotNumber"',
          'item.ITM_NAME AS "itemName"',
          'lot.IS_ACTIVE AS "isActive"',
        ])
        .leftJoin(
          'ITM_MAST',
          'item',
          'lot.MNF_CODE = item.MNF_CODE AND lot.ITM_CODE = item.ITM_CODE',
        );

      if (search && search.trim() !== '') {
        queryBuilder.andWhere('LOWER(lot.LOT_NMBR) LIKE LOWER(:search)', {
          search: `%${search}%`,
        });
      }

      // Get total count
      const total = await queryBuilder.getCount();

      // Pagination
      queryBuilder.offset((pageNum - 1) * limitNum).limit(limitNum);

      // Execute query
      const rawData = await queryBuilder.getRawMany();
      const data = rawData.map((item) => {
        item.isActive = item.isActive === 1;
        return item;
      });

      return {
        isError: false,
        message: 'List of lots fetched successfully',
        data,
        meta: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
        },
      };
    } catch (error) {
      Logger.error(error.message, 'getLotList');
      throw error;
    }
  }

  async updateLotIsActive(
    body: UpdateLotIsActiveReqDto,
    id: string,
  ): Promise<UpdateLotIsActiveResDto> {
    const { isActive } = body;

    const lot = await this.lotRepository.findOne({
      where: { id },
    });

    if (!lot) {
      throw new NotFoundException(`Lot for '${id}' not found`);
    }

    lot.isActive = isActive;
    await this.lotRepository.save(lot);

    return lot;
  }

  async exportLotListToExcel(req: AuthRequest, res: Response): Promise<void> {
    try {
      const manufacturerCode = req.user.id;
      const queryBuilder = this.lotRepository
        .createQueryBuilder('lot')
        .where('lot.MNF_CODE = :manufacturerCode', {
          manufacturerCode,
        });

      // Select specific columns
      queryBuilder
        .select([
          'lot.LOT_NMBR AS "lotNumber"',
          'item.ITM_NAME AS "itemName"',
          'lot.IS_ACTIVE AS "isActive"',
        ])
        .leftJoin(
          'ITM_MAST',
          'item',
          'lot.MNF_CODE = item.MNF_CODE AND lot.ITM_CODE = item.ITM_CODE',
        );

      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Lots list');

      worksheet.columns = [
        { header: 'SR. NO.', key: 'srNo', width: 10 },
        { header: 'LOT NUMBER', key: 'lotNumber', width: 20 },
        { header: 'ITEM NAME', key: 'itemName', width: 20 },
        { header: 'IS ACTIVE', key: 'isActive', width: 20 },
      ];

      // Execute query
      const rawData = await queryBuilder.getRawMany();
      rawData.forEach((item, index) => {
        item.isActive = item.isActive === 1;
        worksheet.addRow({
          srNo: index + 1,
          lotNumber: item.lotNumber,
          itemName: item.itemName,
          isActive: item.isActive,
        });
      });

      // Save workbook to file
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      const fileName = `Lots_${new Date()
        .toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' })
        .replace(' ', 'T')
        .replace(/:/g, '-')}.xlsx`;

      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${fileName}"`,
      );

      await workbook.xlsx.write(res);
    } catch (error) {
      Logger.error(error.message, error, 'exportLotListToExcel');
      throw error;
    }
  }
}
