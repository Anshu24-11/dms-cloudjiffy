import { Injectable } from '@nestjs/common';
import {
  CompanyRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { SyncRemarks } from '@shareable/enum/sync-remarks.enum';
import {
  CompanyDataDto,
  SyncCompanyReqDto,
  CompanyListReqDto,
} from './dto/req';
import { CompanyListResDto, SyncCompanyResDto } from './dto/res';
import { Workbook } from 'exceljs';
import { Response as ExpressResponse } from 'express';
import { AuthRequest } from '@shareable/interface';
import { Logger } from '@shareable/logger';
import { SyncStatus, SyncTable } from '@shareable/enum';
import {
  buildSyncErrorResponse,
  getSyncErrorMessage,
  parseBulkUpsertError,
} from '@shareable/utils';

@Injectable()
export class CompanyService {
  constructor(
    private readonly companyRepository: CompanyRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
  ) {}

  async syncCompanies(dto: SyncCompanyReqDto): Promise<SyncCompanyResDto> {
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
          CMP_CODE: [],
        },
        error: '',
      };
    }

    const companiesToUpsert = data.map((company) => ({
      id: `${cloud_code}_${company?.CMP_CODE}`,
      manufacturerCode: cloud_code,
      companyCode: company?.CMP_CODE,
      companyName: company?.CMP_NAME,
      officeAddress: company?.OFF_ADDR,
      factoryAddress: company?.FAC_ADDR,
      companyVersion: company?.CMP_VERS,
      businessCode: company?.BUS_CODE,
      officePhone: company?.OFF_PHON,
      gstNumber: company?.GST_NMBR,
      email: company?.CMP_EMID,
    }));

    try {
      await this.companyRepository.upsert(companiesToUpsert, ['id']);
    } catch (error) {
      Logger.error(getSyncErrorMessage(error), 'CompanyService.syncCompanies');
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'CMP_CODE',
          itemDataDtoClass: CompanyDataDto,
          getIdentifier: (index) => data[index]?.CMP_CODE,
        }),
        'CMP_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.COMPANY_MASTER,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: companiesToUpsert.length,
        CMP_CODE: companiesToUpsert.map((c) => c?.companyCode),
      },
      error: '',
    };
  }

  async getCompaniesList(
    query: CompanyListReqDto,
    req: AuthRequest,
  ): Promise<CompanyListResDto> {
    try {
      const manufacturerCode = req.user.id;
      const { search, page, limit } = query;
      const pageNum = Number(page) || 1;
      const limitNum = Number(limit) || 10;

      const skip = (pageNum - 1) * limitNum;
      const queryBuilder = this.companyRepository
        .createQueryBuilder('company')
        .where('company.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        });
      queryBuilder.select([
        'company.companyName',
        'company.officeAddress',
        'company.factoryAddress',
        'company.officePhone',
        'company.gstNumber',
        'company.email',
      ]);
      if (search) {
        queryBuilder.andWhere('LOWER(company.companyName) LIKE :search', {
          search: `%${search}%`,
        });
      }

      queryBuilder.offset(skip).limit(limitNum);
      const [data, total] = await queryBuilder.getManyAndCount();
      return {
        isError: false,
        message: 'List of Companies fetched successfully',
        data,
        meta: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
        },
      };
    } catch (error) {
      Logger.error('Error fetching companies list', error);
      throw error;
    }
  }

  async exportToExcel(res: ExpressResponse, req: AuthRequest) {
    try {
      const manufacturerCode = req.user.id;
      const queryBuilder = this.companyRepository
        .createQueryBuilder('company')
        .where('company.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        });

      queryBuilder.select([
        'company.companyName',
        'company.officeAddress',
        'company.factoryAddress',
        'company.officePhone',
        'company.gstNumber',
        'company.email',
      ]);

      const companies = await queryBuilder.getMany();

      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Companies');

      worksheet.columns = [
        { header: 'SR. NO.', key: 'srNo', width: 10 },
        { header: 'COMPANY NAME', key: 'companyName', width: 20 },
        { header: 'OFFICE ADDRESS', key: 'officeAddress', width: 50 },
        { header: 'FACTORY ADDRESS', key: 'factoryAddress', width: 50 },
        { header: 'MOBILE NO.', key: 'mobileNo', width: 15 },
        { header: 'GST NO.', key: 'gstNumber', width: 20 },
        { header: 'LOGIN EMAIL', key: 'email', width: 30 },
      ];

      companies.forEach((m, index) => {
        worksheet.addRow({
          srNo: index + 1,
          companyName: m.companyName,
          officeAddress: m.officeAddress,
          factoryAddress: m.factoryAddress,
          mobileNo: m.officePhone,
          gstNumber: m.gstNumber,
          email: m.email,
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      const fileName = `Company_${new Date()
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
      Logger.error('Error exporting companies to Excel', error);
      throw error;
    }
  }
}
