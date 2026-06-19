import { Injectable } from '@nestjs/common';
import {
  ManufacturerRepository,
  PartyRepository,
  PartyGroupRepository,
  PartyMappingRepository,
} from '@shareable/database/repository';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { SyncRemarks } from '@shareable/enum/sync-remarks.enum';
import {
  PartyDataDto,
  PartyGroupDataDto,
  PartyMappingDataDto,
  SyncPartyReqDto,
  SyncPartyGroupReqDto,
  SyncPartyMappingReqDto,
} from './dto/req';
import {
  SyncPartyResDto,
  SyncPartyGroupResDto,
  SyncPartyMappingResDto,
} from './dto/res';
import { SyncStatus, SyncTable } from '@shareable/enum';
import { Logger } from '@shareable/logger';
import {
  buildSyncErrorResponse,
  getSyncErrorMessage,
  parseBulkUpsertError,
} from '@shareable/utils';

@Injectable()
export class PartyService {
  constructor(
    private readonly partyRepository: PartyRepository,
    private readonly partyGroupRepository: PartyGroupRepository,
    private readonly partyMappingRepository: PartyMappingRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
  ) {}

  async syncParties(dto: SyncPartyReqDto): Promise<SyncPartyResDto> {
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
          ADR_CODE: [],
        },
        error: '',
      };
    }

    const partiesToUpsert = data.map((party) => ({
      id: `${cloud_code}_${party?.ADR_CODE}`,
      manufacturerCode: cloud_code,
      partyCode: party?.ADR_CODE,
      partyName: party?.ADR_NAME,
      address: party?.ADR_DETA,
      phoneNumber: party?.PHO_NMBR,
      gstNumber: party?.GST_NMBR,
      pinCode: party?.PIN_CODE,
    }));

    try {
      await this.partyRepository.upsert(partiesToUpsert, ['id']);
    } catch (error) {
      Logger.error(getSyncErrorMessage(error), 'PartyService.syncParties');
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'ADR_CODE',
          itemDataDtoClass: PartyDataDto,
          getIdentifier: (index) => data[index]?.ADR_CODE,
        }),
        'ADR_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.PARTY,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: partiesToUpsert.length,
        ADR_CODE: partiesToUpsert.map((record) => record?.partyCode),
      },
      error: '',
    };
  }

  async syncPartyGroups(
    dto: SyncPartyGroupReqDto,
  ): Promise<SyncPartyGroupResDto> {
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
          GRP_CODE: [],
        },
        error: '',
      };
    }

    const partyGroupsToUpsert = data.map((group) => ({
      id: `${cloud_code}_${group?.GRP_CODE}`,
      manufacturerCode: cloud_code,
      groupCode: group?.GRP_CODE,
      groupName: group?.GRP_NAME,
      phoneNumber: group?.PHO_NMBR,
    }));

    try {
      await this.partyGroupRepository.upsert(partyGroupsToUpsert, ['id']);
    } catch (error) {
      Logger.error(getSyncErrorMessage(error), 'PartyService.syncPartyGroups');
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'GRP_CODE',
          itemDataDtoClass: PartyGroupDataDto,
          getIdentifier: (index) => data[index]?.GRP_CODE,
        }),
        'GRP_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.PARTY_GROUP,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: partyGroupsToUpsert.length,
        GRP_CODE: partyGroupsToUpsert.map((record) => record?.groupCode),
      },
      error: '',
    };
  }

  async syncPartyMappings(
    dto: SyncPartyMappingReqDto,
  ): Promise<SyncPartyMappingResDto> {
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
          ADR_CODE: [],
          DLR_CODE: [],
        },
        error: '',
      };
    }

    const partyMappingsToUpsert = data.map((mapping) => ({
      id: `${cloud_code}_${mapping?.LED_CODE}_${mapping?.ADR_CODE}_${mapping?.DLR_CODE}`,
      manufacturerCode: cloud_code,
      ledgerCode: mapping?.LED_CODE,
      partyCode: mapping?.ADR_CODE,
      groupCode: mapping?.GRP_CODE,
      dealerCode: mapping?.DLR_CODE,
    }));

    try {
      await this.partyMappingRepository.upsert(partyMappingsToUpsert, ['id']);
    } catch (error) {
      Logger.error(
        getSyncErrorMessage(error),
        'PartyService.syncPartyMappings',
      );
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'LED_CODE',
          itemDataDtoClass: PartyMappingDataDto,
          getIdentifier: (index) => data[index]?.LED_CODE,
        }),
        'LED_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.PARTY_MAPPING,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: partyMappingsToUpsert.length,
        LED_CODE: partyMappingsToUpsert.map((record) => record?.ledgerCode),
        ADR_CODE: partyMappingsToUpsert.map((record) => record?.partyCode),
        DLR_CODE: partyMappingsToUpsert.map((record) => record?.dealerCode),
      },
      error: '',
    };
  }
}
