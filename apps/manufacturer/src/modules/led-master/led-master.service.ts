import { Injectable } from '@nestjs/common';
import {
  LedMasterRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { SyncRemarks } from '@shareable/enum/sync-remarks.enum';
import { LedMasterDataDto, SyncLedMasterReqDto } from './dto/req';
import { SyncLedMasterResDto } from './dto/res/sync-led-master-res.dto';
import { SyncStatus, SyncTable } from '@shareable/enum';
import { Logger } from '@shareable/logger';
import {
  buildSyncErrorResponse,
  getSyncErrorMessage,
  parseBulkUpsertError,
} from '@shareable/utils';

@Injectable()
export class LedMasterService {
  constructor(
    private readonly ledMasterRepository: LedMasterRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
  ) {}

  async syncLedMasters(dto: SyncLedMasterReqDto): Promise<SyncLedMasterResDto> {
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
          LED_CODE: [],
        },
        error: '',
      };
    }

    const ledMastersToUpsert = data.map((ledMaster) => ({
      id: `${cloud_code}_${ledMaster?.LED_CODE}`,
      manufacturerCode: cloud_code,
      ledCode: ledMaster?.LED_CODE,
      ledName: ledMaster?.LED_NAME,
      ledgerHeadCode: ledMaster?.LHD_CODE,
      officeAddress: ledMaster?.OFF_ADDR,
      gstNumber: ledMaster?.GST_NMBR,
      panNumber: ledMaster?.LED_PANN,
      groupCode: ledMaster?.GRP_CODE,
      creditDays: ledMaster?.CRE_DAYS,
      creditLimit: ledMaster?.CRE_LIMI,
      emailAddress: ledMaster?.EMA_ADDR,
      contactPerson: ledMaster?.CON_PERS,
      areaCode: ledMaster?.ARE_CODE,
      mobileNumber: ledMaster?.MOB_NMBR,
      officeNumber: ledMaster?.OFF_NMBR,
      employeeCode: ledMaster?.EMP_CODE,
      fieldName: ledMaster?.FLD_NAME,
    }));

    try {
      await this.ledMasterRepository.upsert(ledMastersToUpsert, ['id']);
    } catch (error) {
      Logger.error(
        getSyncErrorMessage(error),
        'LedMasterService.syncLedMasters',
      );
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'LED_CODE',
          itemDataDtoClass: LedMasterDataDto,
          getIdentifier: (index) => data[index]?.LED_CODE,
        }),
        'LED_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.LED_MASTER,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: ledMastersToUpsert.length,
        LED_CODE: ledMastersToUpsert.map((ledMaster) => ledMaster?.ledCode),
      },
      error: '',
    };
  }
}
