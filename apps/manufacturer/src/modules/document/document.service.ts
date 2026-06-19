import { Injectable } from '@nestjs/common';
import {
  DealerRepository,
  DocumentRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { SyncRemarks } from '@shareable/enum/sync-remarks.enum';
import { DocumentDataDto, SyncDocumentReqDto } from './dto/req';
import { UploadZipResDto } from './dto/res';
import { SyncDocumentResDto } from './dto/res/sync-document-res.dto';
import { SyncStatus, SyncTable } from '@shareable/enum';
import { DocumentS3UploadService } from './document-s3-upload.service';
import { WhatsAppService } from '@shareable/modules/whatsapp/whatsapp.service';
import { Logger } from '@shareable/logger';
import { unlink } from 'fs/promises';
import {
  buildSyncErrorResponse,
  getSyncErrorMessage,
  parseBulkUpsertError,
} from '@shareable/utils';

@Injectable()
export class DocumentService {
  constructor(
    private readonly documentRepository: DocumentRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
    private readonly whatsappService: WhatsAppService,
    private readonly dealerRepository: DealerRepository,
    private readonly documentS3UploadService: DocumentS3UploadService,
  ) {}

  async syncDocuments(dto: SyncDocumentReqDto): Promise<SyncDocumentResDto> {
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
          BRN_CODE: [],
          TRN_CODE: [],
        },
        error: '',
      };
    }

    const documentsToUpsert = data.map((doc) => ({
      id: `${cloud_code}_${doc?.CMP_CODE}_${doc?.BRN_CODE}_${doc?.TRN_CODE}`,
      manufacturerCode: cloud_code,
      companyCode: doc?.CMP_CODE,
      branchCode: doc?.BRN_CODE,
      transactionCode: doc?.TRN_CODE,
      billDate: doc?.BIL_DATE,
      billNumber: doc?.BIL_NMBR,
      ledgerCode: doc?.LED_CODE,
      bookCode: doc?.BOK_CODE,
      billPieces: doc?.BIL_PCES,
      billQuantity: doc?.BIL_QNTY,
      billNetAmount: doc?.BIL_NETA,
      ledgerName: doc?.LED_NAME,
      bookName: doc?.BOK_NAME,
      documentType: doc?.DOC_TYPE,
      dealerCode: doc?.CUS_CODE,
      ledgerPhone: doc?.LED_PHON,
      documentName: doc?.DOC_NAME,
      billFile: doc?.BIL_FILE,
      gstNumber: doc?.GST_NMBR,
    }));

    try {
      await this.documentRepository.upsert(documentsToUpsert, ['id']);
    } catch (error) {
      Logger.error(getSyncErrorMessage(error), 'DocumentService.syncDocuments');
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'TRN_CODE',
          itemDataDtoClass: DocumentDataDto,
          getIdentifier: (index) => data[index]?.TRN_CODE,
        }),
        'TRN_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.DOCUMENT_PRINT,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    if (manufacturer.dealerCodes?.length > 0) {
      const qb = this.dealerRepository.createQueryBuilder('dealer');
      qb.where('dealer.dealerCode IN (:...codes)', {
        codes: manufacturer.dealerCodes,
      }).select([
        'dealer.dealerCode',
        'dealer.whatsappNumber',
        'dealer.contactPerson',
      ]);

      const dealers = await qb.getMany();
      const now = new Date();
      const formattedDate = [
        String(now.getDate()).padStart(2, '0'),
        String(now.getMonth() + 1).padStart(2, '0'),
        now.getFullYear(),
      ].join('-');

      const docTypes = [
        ...new Set(
          documentsToUpsert.map((doc) => doc?.documentType?.toString()),
        ),
      ];

      for (const dealer of dealers) {
        if (dealer?.whatsappNumber?.trim()) {
          this.whatsappService
            .sendDmsNewDocumentsUploaded(dealer.whatsappNumber, {
              contactPerson: dealer?.contactPerson || ' ',
              manufacturerName: manufacturer?.manufacturerName || ' ',
              documentType: docTypes.join(', ') || ' ',
              uploadDate: formattedDate || ' ',
            })
            .catch((err) => {
              Logger.error(
                `Failed to send WhatsApp for dealer ${dealer.dealerCode}: ${err?.message}`,
                err?.response?.data?.error?.message || err?.stack,
                'DocumentService - syncDocuments',
              );
            });
        }
      }
    }

    return {
      status: 1,
      data: {
        record_count: documentsToUpsert.length,
        CMP_CODE: documentsToUpsert.map((doc) => doc?.companyCode),
        BRN_CODE: documentsToUpsert.map((doc) => doc?.branchCode),
        TRN_CODE: documentsToUpsert.map((doc) => doc?.transactionCode),
      },
      error: '',
    };
  }

  async uploadZipToS3(
    manufacturerCode: string,
    file: Express.Multer.File,
  ): Promise<UploadZipResDto> {
    try {
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode },
      });
      if (!manufacturer) {
        await this.removeZipTempFile(file);
        return {
          status: 0,
          data: '',
          error: `Manufacturer with code '${manufacturerCode}' not found`,
          errors: [
            {
              field: 'manufacturerCode',
              message: `Manufacturer with code '${manufacturerCode}' not found`,
            },
          ],
        };
      }
      const result = await this.documentS3UploadService.uploadZipArchive(
        file,
        manufacturerCode,
      );
      return {
        status: 1,
        data: {
          record_count: result.record_count,
          uploaded_files: result.uploaded_files,
        },
        error: '',
      };
    } catch (error) {
      Logger.error(
        error?.message,
        error?.stack,
        'DocumentService.uploadZipToS3',
      );
      await this.removeZipTempFile(file);
      return {
        status: 0,
        data: '',
        error: error?.message || 'An unexpected error occurred',
        errors: [
          {
            field: 'file',
            message: error?.message || 'An unexpected error occurred',
          },
        ],
      };
    }
  }

  private async removeZipTempFile(file: Express.Multer.File): Promise<void> {
    if (!file?.path) return;
    await unlink(file.path).catch((err: NodeJS.ErrnoException) => {
      if (err?.code === 'ENOENT') return;
      Logger.warn(
        `Failed to remove temp upload file ${file.path}: ${err?.message}`,
        err?.stack,
        'DocumentService.removeZipTempFile',
      );
    });
  }
}
