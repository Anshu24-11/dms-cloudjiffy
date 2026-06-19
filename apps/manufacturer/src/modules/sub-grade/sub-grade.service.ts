import { Injectable } from '@nestjs/common';
import {
  SubGradeRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { SyncRemarks } from '@shareable/enum/sync-remarks.enum';
import {
  SubGradeDataDto,
  SubgradeListReqDto,
  SyncSubGradeReqDto,
} from './dto/req';
import { SubgradeListResDto, SyncSubGradeResDto } from './dto/res';
import { AuthRequest } from '@shareable/interface';
import { Logger } from '@shareable/logger';
import { GradeEntity } from '@shareable/database/entities';
import { Response } from 'express';
import { Workbook } from 'exceljs';
import { SyncStatus, SyncTable } from '@shareable/enum';
import {
  buildSyncErrorResponse,
  getSyncErrorMessage,
  parseBulkUpsertError,
} from '@shareable/utils';

@Injectable()
export class SubGradeService {
  constructor(
    private readonly subGradeRepository: SubGradeRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
  ) {}

  async syncSubGrades(dto: SyncSubGradeReqDto): Promise<SyncSubGradeResDto> {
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
          SUB_GCOD: [],
          GRD_CODE: [],
        },
        error: '',
      };
    }

    const subGradesToUpsert = data.map((subGrade) => ({
      id: `${cloud_code}_${subGrade?.SUB_GCOD}_${subGrade?.GRD_CODE}`,
      manufacturerCode: cloud_code,
      subGradeCode: subGrade?.SUB_GCOD,
      subGradeName: subGrade?.GRD_NAME,
      gradeCode: subGrade?.GRD_CODE,
      startWeight: subGrade?.GRD_STWT,
      endWeight: subGrade?.GRD_ENWT,
      rateDifference: subGrade?.RAT_DIFF,
      displayIndex: subGrade?.IDX_DISP,
    }));

    try {
      await this.subGradeRepository.upsert(subGradesToUpsert, ['id']);
    } catch (error) {
      Logger.error(getSyncErrorMessage(error), 'SubGradeService.syncSubGrades');
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'SUB_GCOD',
          itemDataDtoClass: SubGradeDataDto,
          getIdentifier: (index) =>
            data[index]?.SUB_GCOD !== undefined
              ? String(data[index].SUB_GCOD)
              : undefined,
        }),
        'SUB_GCOD',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.SUB_GRADE,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: subGradesToUpsert.length,
        SUB_GCOD: subGradesToUpsert.map((sg) => sg?.subGradeCode),
        GRD_CODE: subGradesToUpsert
          .map((sg) => sg?.gradeCode)
          .filter((gc) => gc !== undefined && gc !== null),
      },
      error: '',
    };
  }

  async getSubGradesByManufacturer(
    req: AuthRequest,
    dto: SubgradeListReqDto,
  ): Promise<SubgradeListResDto> {
    try {
      const manufacturerCode = req.user.id;
      const { search, limit, page } = dto;

      const limitNum = Number(limit) || 10;
      const pageNum = Number(page) || 1;
      const offset = (pageNum - 1) * limitNum;

      // Base query builder for filtering
      const qb = this.subGradeRepository
        .createQueryBuilder('subGrade')
        .where('subGrade.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        });

      // Data query with joins and select
      qb.select([
        'grade.gradeName AS "grade"',
        'subGrade.subGradeName AS "subGrade"',
      ]).leftJoin(
        GradeEntity, // Use entity reference instead of table name
        'grade',
        'subGrade.manufacturerCode = grade.manufacturerCode AND subGrade.gradeCode = grade.gradeCode',
      );

      if (search?.trim()) {
        qb.andWhere(
          '(LOWER(subGrade.subGradeName) LIKE LOWER(:search) OR LOWER(grade.gradeName) LIKE LOWER(:search))',
          {
            search: `%${search.trim()}%`,
          },
        );
      }
      // Get total count before pagination
      const total = await qb.getCount();
      // Apply pagination and get data
      const data = await qb.offset(offset).limit(limitNum).getRawMany();
      return {
        isError: false,
        message: 'List of sub-grades fetched successfully',
        data,
        meta: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
        },
      };
    } catch (error) {
      Logger.error(error.message, error, 'getSubGradesByManufacturer');
      throw error;
    }
  }

  async getSubGradeListExcel(req: AuthRequest, res: Response): Promise<void> {
    try {
      const manufacturerCode = req.user.id;
      const qb = this.subGradeRepository
        .createQueryBuilder('subGrade')
        .where('subGrade.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        });

      qb.select([
        'grade.gradeName AS gradeName',
        'subGrade.subGradeName AS subGradeName',
      ]).leftJoin(
        GradeEntity, // Use entity reference instead of table name
        'grade',
        'subGrade.manufacturerCode = grade.manufacturerCode AND subGrade.gradeCode = grade.gradeCode',
      );
      const data = await qb.getRawMany();
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('SubGrade');

      worksheet.columns = [
        { header: 'SR.No', key: 'SrNo', width: 10 },
        { header: 'GRADE', key: 'gradeName', width: 30 },
        { header: 'SUB GRADE', key: 'subGradeName', width: 30 },
      ];

      data.forEach((m, index) => {
        worksheet.addRow({
          SrNo: index + 1,
          gradeName: m.gradeName,
          subGradeName: m.subGradeName,
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );

      const fileName = `SubGrades_${new Date()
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
