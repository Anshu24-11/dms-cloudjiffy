import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import {
  DealerRepository,
  DocumentRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { AuthRequest } from '@shareable/interface';
import {
  GetDocumentDownloadUrlResDto,
  GetDocumentFiltersResDto,
  DocumentDataDto,
  GetDocumentListResDto,
} from './dto/res';
import { DocumentTypeEnum } from '@shareable/enum';
import { GetDocumentListReqDto } from './dto/req';
import { plainToInstance } from 'class-transformer';
import { AwsS3Service } from '@shareable/modules/aws-s3/aws-s3/aws-s3.service';

@Injectable()
export class DocumentService {
  constructor(
    private readonly dealerRepository: DealerRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly documentRepository: DocumentRepository,
    private readonly awsS3Service: AwsS3Service,
  ) {}

  //  Parse "DD-MM-YYYY" → valid Date object here in service
  private parseDDMMYYYY(dateStr: string, isEnd: boolean): Date {
    const [day, month, year] = dateStr.trim().split('-');
    const iso = `${year}-${month}-${day}T${isEnd ? '23:59:59' : '00:00:00'}`;
    const date = new Date(iso);
    if (isNaN(date.getTime())) {
      throw new BadRequestException(`Invalid date value: ${dateStr}`);
    }
    return date;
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

  async getDocumentListFilter(
    req: AuthRequest,
    manufacturerCode: string,
  ): Promise<GetDocumentFiltersResDto> {
    try {
      await this.validateManufacturer(manufacturerCode);

      await this.validateDealer(String(req.user.id), manufacturerCode);

      const billingPartyData = await this.documentRepository
        .createQueryBuilder('doc')
        .where('doc.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        })
        .groupBy('doc.ledgerName')
        .select(['doc.ledgerName AS `key`', 'doc.ledgerName AS `value`'])
        .getRawMany();

      const documentTypeData = Object.entries(DocumentTypeEnum).map(
        ([key, value]) => ({
          key: key
            .split('_')
            .map(
              (word) =>
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
            )
            .join(' '),
          value: value,
        }),
      );

      return {
        documentTypeData,
        billingPartyData,
      };
    } catch (error) {
      Logger.error(error.message, error, 'DocumentService');
      throw error;
    }
  }

  async getDocumentList(
    req: AuthRequest,
    manufacturerCd: string,
    query: GetDocumentListReqDto,
  ): Promise<GetDocumentListResDto> {
    try {
      const {
        page = 1,
        limit = 10,
        startDate,
        endDate,
        search,
        billingParty,
        documentType,
      } = query;

      const { manufacturerCode } =
        await this.validateManufacturer(manufacturerCd);

      const dealerCode = req.user.id;

      await this.validateDealer(String(dealerCode), manufacturerCode);

      const qb = this.documentRepository.createQueryBuilder('doc');

      //  Base filters
      qb.where('doc.manufacturerCode = :manufacturerCode', {
        manufacturerCode,
      }).andWhere('doc.dealerCode = :dealerCode', {
        dealerCode,
      });

      // Date filter
      if (startDate && endDate) {
        qb.andWhere('doc.billDate BETWEEN :startDate AND :endDate', {
          startDate: this.parseDDMMYYYY(startDate, false),
          endDate: this.parseDDMMYYYY(endDate, true),
        });
      } else if (startDate) {
        qb.andWhere('doc.billDate >= :startDate', {
          startDate: this.parseDDMMYYYY(startDate, false),
        });
      } else if (endDate) {
        qb.andWhere('doc.billDate <= :endDate', {
          endDate: this.parseDDMMYYYY(endDate, true),
        });
      }

      // Type filter
      if (documentType) {
        qb.andWhere('doc.documentType = :documentType', {
          documentType,
        });
      }

      // Billing party filter (exact match on ledgerName)
      if (billingParty?.trim()) {
        qb.andWhere('LOWER(doc.ledgerName) = LOWER(:billingParty)', {
          billingParty: billingParty.trim(),
        });
      }

      //  Search
      if (search?.trim()) {
        qb.andWhere(
          `(
            LOWER(doc.billNumber) LIKE LOWER(:search)
            OR LOWER(doc.ledgerName) LIKE LOWER(:search)
            OR LOWER(doc.documentType) LIKE LOWER(:search)
            OR LOWER(doc.documentName) LIKE LOWER(:search)
            OR CAST(doc.billNetAmount AS CHAR) LIKE :search
            OR DATE_FORMAT(doc.billDate, '%d-%m-%Y') LIKE :search
          )`,
          {
            search: `%${search.trim()}%`,
          },
        );
      }

      qb.select([
        'doc.id AS id',
        'doc.billNumber AS documentNumber',
        'doc.billDate AS date',
        'doc.ledgerName AS billingPartyName',
        'doc.documentType AS type',
        'doc.billNetAmount AS amount',
        'doc.documentName AS document',
      ]);

      // Get total count
      const total = await qb.getCount();

      // Pagination
      qb.offset((Number(page) - 1) * Number(limit)).limit(Number(limit));

      // Get data (RAW)
      const data = await qb.getRawMany();

      return {
        isError: false,
        message: 'Document list fetched successfully',
        data: plainToInstance(DocumentDataDto, data, {
          excludeExtraneousValues: true,
        }),
        meta: {
          total,
          page: Number(page),
          limit: Number(limit),
          totalPages: Math.ceil(total / Number(limit)),
        },
      };
    } catch (error) {
      Logger.error(error.message, error, 'DocumentService');
      throw error;
    }
  }

  private buildS3Key(manufacturerCode: string, documentName: string): string {
    return this.awsS3Service.buildObjectKey(manufacturerCode, documentName);
  }

  async getDocumentDownloadUrl(
    req: AuthRequest,
    manufacturerCode: string,
    documentId: string,
  ): Promise<GetDocumentDownloadUrlResDto> {
    try {
      const { manufacturerCode: validatedManufacturerCode } =
        await this.validateManufacturer(manufacturerCode);

      const dealerCode = String(req.user.id);
      await this.validateDealer(dealerCode, validatedManufacturerCode);

      const document = await this.documentRepository.findOne({
        where: {
          id: documentId,
          manufacturerCode: validatedManufacturerCode,
          dealerCode,
        },
      });

      if (!document) {
        throw new BadRequestException(`Invalid document ID: ${documentId}`);
      }
      if (!document.documentName) {
        throw new BadRequestException(
          'Document file name is not available in system',
        );
      }

      const objectKey = this.buildS3Key(
        validatedManufacturerCode,
        document.documentName,
      );

      try {
        await this.awsS3Service.headObject({ Key: objectKey });
      } catch (error) {
        const awsError = error;
        if (
          awsError?.$metadata?.httpStatusCode === 404 ||
          awsError?.name === 'NotFound' ||
          awsError?.code === 'NotFound' ||
          awsError?.Code === 'NotFound'
        ) {
          throw new BadRequestException('Document file not found in S3');
        }
        Logger.error(awsError.message ?? awsError, awsError, 'DocumentService');
        throw new BadRequestException('Unable to verify document file in S3');
      }

      const downloadUrl = await this.awsS3Service.getSignedGetObjectUrl({
        Key: objectKey,
        ResponseContentDisposition: `attachment; filename="${document?.documentName?.replace(/"/g, '')}"`,
      });
      return { downloadUrl };
    } catch (error) {
      Logger.error(error.message, error, 'DocumentService');
      throw error;
    }
  }
}
