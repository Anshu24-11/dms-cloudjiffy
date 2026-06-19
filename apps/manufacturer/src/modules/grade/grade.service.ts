import { Injectable } from '@nestjs/common';
import {
  GradeRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { SyncRemarks } from '@shareable/enum/sync-remarks.enum';
import { GradeDataDto, GradeListReqDto, SyncGradeReqDto } from './dto/req';
import { SyncGradeResDto } from './dto/res/sync-grade-res.dto';
import { AuthRequest } from '@shareable/interface';
import { Logger } from '@shareable/logger';
import { GradeListResDto, GradesListDataDto } from './dto/res';
import { Workbook } from 'exceljs';
import { Response } from 'express';
import { SyncStatus, SyncTable } from '@shareable/enum';
import {
  buildSyncErrorResponse,
  getSyncErrorMessage,
  parseBulkUpsertError,
} from '@shareable/utils';
import { GradeEntity } from '@shareable/database/entities';

@Injectable()
export class GradeService {
  constructor(
    private readonly gradeRepository: GradeRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
  ) {}

  async syncGrades(dto: SyncGradeReqDto): Promise<SyncGradeResDto> {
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
          GRD_CODE: [],
        },
        error: '',
      };
    }

    const gradesToUpsert = data.map((grade) => ({
      id: `${cloud_code}_${grade?.GRD_CODE}`,
      manufacturerCode: cloud_code,
      gradeCode: grade?.GRD_CODE,
      gradeName: grade?.GRD_NAME,
      displayIndex: grade?.IDX_DISP,
    }));

    try {
      await this.gradeRepository.upsert(gradesToUpsert, ['id']);
    } catch (error) {
      Logger.error(getSyncErrorMessage(error), 'GradeService.syncGrades');
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'GRD_CODE',
          itemDataDtoClass: GradeDataDto,
          getIdentifier: (index) => data[index]?.GRD_CODE,
        }),
        'GRD_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.GRADE_MASTER,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: gradesToUpsert.length,
        GRD_CODE: gradesToUpsert.map((grade) => grade?.gradeCode),
      },
      error: '',
    };
  }

  async getGrades(
    dto: GradeListReqDto,
    req: AuthRequest,
  ): Promise<GradeListResDto> {
    try {
      const manufacturerCode = req.user.id;
      const { search, limit, page } = dto;
      const pageNum = Number(page) || 1;
      const limitNum = Number(limit) || 10;
      const queryBuilder = this.gradeRepository
        .createQueryBuilder('grade')
        .where('grade.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        });

      if (search) {
        queryBuilder.andWhere(
          '(LOWER(grade.gradeCode) LIKE LOWER(:search) OR LOWER(grade.gradeName) LIKE LOWER(:search))',
          {
            search: `%${search}%`,
          },
        );
      }

      const skip = (pageNum - 1) * limitNum;
      const [grades, total] = await queryBuilder
        .skip(skip)
        .take(limitNum)
        .orderBy('grade.createdAt', 'DESC')
        .getManyAndCount();

      const data: GradesListDataDto[] = grades.map((grade) => ({
        gradeCode: grade?.gradeCode,
        grade: grade?.gradeName,
      }));
      return {
        isError: false,
        message: 'Grades List fetched successfully',
        data,
        meta: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
        },
      };
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  async getGradesToExcel(req: AuthRequest, res: Response): Promise<void> {
    try {
      const manufacturerCode = req.user.id;
      const queryBuilder = this.gradeRepository
        .createQueryBuilder('grade')
        .where('grade.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        });

      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Grades');

      worksheet.columns = [
        { header: 'Sr No', key: 'SrNo', width: 10 },
        { header: 'GRADE CODE', key: 'gradeCode', width: 20 },
        { header: 'GRADE', key: 'grade', width: 20 },
      ];

      const grades: GradeEntity[] = await queryBuilder.getMany();

      grades.forEach((grade, index) => {
        worksheet.addRow({
          SrNo: index + 1,
          gradeCode: grade?.gradeCode,
          grade: grade?.gradeName,
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      const fileName = `Grades_${new Date()
        .toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' })
        .replace(' ', 'T')
        .replace(/:/g, '-')}.xlsx`;

      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${fileName}"`,
      );

      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      Logger.error('Failed to export grades to Excel', error);
      throw error;
    }
  }
}
