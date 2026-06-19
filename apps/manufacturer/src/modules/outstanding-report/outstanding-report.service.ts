import { Injectable } from '@nestjs/common';
import {
  OutstandingRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { SyncRemarks } from '@shareable/enum/sync-remarks.enum';
import { SyncOutstandingItemDto, SyncOutstandingReqDto } from './dto/req';
import { SyncOutstandingResDto } from './dto/res';
import { SyncStatus, SyncTable } from '@shareable/enum';
import { Logger } from '@shareable/logger';
import {
  buildSyncErrorResponse,
  getSyncErrorMessage,
  parseBulkUpsertError,
} from '@shareable/utils';

@Injectable()
export class OutstandingReportService {
  constructor(
    private readonly outstandingRepository: OutstandingRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
  ) {}

  async syncOutstanding(
    dto: SyncOutstandingReqDto,
  ): Promise<SyncOutstandingResDto> {
    const { cloud_code, pageno, data } = dto;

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

    const outstandingToInsert =
      data?.map((item) => ({
        id: `${cloud_code}_${item?.CMP_CODE}_${item?.BRN_CODE}_${item?.TRN_CODE}`,
        manufacturerCode: cloud_code,
        companyCode: item?.CMP_CODE,
        branchCode: item?.BRN_CODE,
        transactionCode: item?.TRN_CODE,
        billDate: item?.BIL_DATE ? new Date(item?.BIL_DATE) : undefined,
        billNumber: item?.BIL_NMBR,
        netAmount: item?.BIL_NETA,
        creditDays: item?.DUE_DAYS,
        dueDate: item?.DUE_DATE ? new Date(item?.DUE_DATE) : undefined,
        totalReceiptAmount: item?.TOT_RAMT,
        dueAmount: item?.BALANCE,
        dealerCode: item?.CUS_CODE,
        collectionMan: item?.EMP_NAME,
        partyName: item?.LED_NAME,
        areaName: item?.ARE_NAME,
        agentName: item?.AGE_NAME,
        groupName: item?.GRP_NAME,
        partyPhone: item?.LED_PHON,
        agentPhone: item?.AGE_PHON,
        companyAlias: item?.CMP_ALIS,
        officeAddress: item?.OFF_ADDR,
        deliveryPartyName: item?.DLY_NAME,
        deliveryAddress: item?.DLY_ADDR,
        salesMan: item?.SAL_MANS,
        quantity: item?.BIL_QNTY,
        interestRate: item?.INT_RATE,
        gstNumber: item?.GST_NMBR,
        partyCode: item?.LED_CODE,
        brandDesign: item?.ITM_DEGN,
        companyName: item?.CMP_NAME,
      })) ?? [];

    try {
      if (pageno === 1) {
        await this.outstandingRepository.delete({
          manufacturerCode: cloud_code,
        });
      }

      if (outstandingToInsert.length > 0) {
        await this.outstandingRepository.insert(outstandingToInsert);
      }
    } catch (error) {
      Logger.error(
        getSyncErrorMessage(error),
        'OutstandingReportService.syncOutstanding',
      );
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'CMP_CODE',
          itemDataDtoClass: SyncOutstandingItemDto,
          getIdentifier: (index) => data?.[index]?.CMP_CODE,
        }),
        'CMP_CODE',
      );
    }

    if (outstandingToInsert.length > 0) {
      await this.syncThirdPartyService.thirdPartySyncStatus(
        cloud_code,
        SyncTable.OUTSTANDING_REPORT,
        SyncStatus.SUCCESS,
        SyncRemarks.UPLOAD,
      );
    }

    return {
      status: 1,
      data: {
        record_count: outstandingToInsert.length,
        CMP_CODE: outstandingToInsert.map((o) => o?.companyCode),
        BRN_CODE: outstandingToInsert.map((o) => o?.branchCode),
        TRN_CODE: outstandingToInsert.map((o) => o?.transactionCode),
      },
      error: '',
    };
  }
}
