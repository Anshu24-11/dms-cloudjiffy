import { Injectable } from '@nestjs/common';
import {
  DealerRepository,
  ManufacturerRepository,
  PriceListRepository,
} from '@shareable/database/repository';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { SyncStatus, SyncTable } from '@shareable/enum';
import { SyncRemarks } from '@shareable/enum/sync-remarks.enum';
import { PriceListDto, SyncPriceListReqDto } from './dto/req';
import { SyncPriceListResDto } from './dto/res';
import { WhatsAppService } from '@shareable/modules/whatsapp/whatsapp.service';
import { Logger } from '@shareable/logger';
import {
  buildSyncErrorResponse,
  getSyncErrorMessage,
  parseBulkUpsertError,
} from '@shareable/utils';

@Injectable()
export class PriceListService {
  constructor(
    private readonly priceListRepository: PriceListRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
    private readonly whatsAppService: WhatsAppService,
    private readonly dealerRepository: DealerRepository,
  ) {}

  async syncPriceList(dto: SyncPriceListReqDto): Promise<SyncPriceListResDto> {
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
          EFF_DATE: [],
        },
        error: '',
      };
    }

    const effectiveDates = [
      ...new Set(
        data.map((item) => new Date(item.EFF_DATE).toISOString().slice(0, 10)),
      ),
    ];

    const priceListRecords = data.map((item) => ({
      manufacturerCode: cloud_code,
      itemCode: item.ITM_CODE,
      itemRate: item.ITM_RATE,
      effectiveDate: new Date(item.EFF_DATE),
      gradeName: item.ITM_GRAD,
      subGradeCode: item.SUB_GCOD,
      subGradeName: item.GRD_NAME,
    }));

    try {
      await this.priceListRepository
        .createQueryBuilder()
        .delete()
        .where('MNF_CODE = :code', { code: cloud_code })
        .andWhere('CAST(EFF_DATE AS DATE) IN (:...dates)', {
          dates: effectiveDates,
        })
        .execute();

      await this.priceListRepository.save(priceListRecords);
    } catch (error) {
      Logger.error(
        getSyncErrorMessage(error),
        'PriceListService.syncPriceList',
      );
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'EFF_DATE',
          itemDataDtoClass: PriceListDto,
          getIdentifier: (index) => data[index]?.EFF_DATE,
        }),
        'EFF_DATE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.PRICE_LIST,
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
      const formattedDate = effectiveDates.map((date) =>
        date.split('-').reverse().join('-'),
      );
      if (dealers.length > 0) {
        for (const dealer of dealers) {
          if (dealer && dealer?.whatsappNumber?.trim()) {
            this.whatsAppService
              .sendPriceListUploadToDealer(dealer.whatsappNumber, {
                contactPerson: dealer?.contactPerson || '',
                manufacturerName: manufacturer.manufacturerName,
                effectiveDate: formattedDate.join(', ') || '',
              })
              .catch((err) => {
                Logger.error(
                  `Failed to send WhatsApp for dealer ${dealer.dealerCode}: ${err?.message}`,
                  err?.response?.data?.error?.message || err?.stack,
                  'PriceListService - syncPriceListService',
                );
              });
          }
        }
      }
    }

    return {
      status: 1,
      data: {
        record_count: priceListRecords.length,
        EFF_DATE: effectiveDates,
      },
      error: '',
    };
  }
}
