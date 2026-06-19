import { Injectable, NotFoundException } from '@nestjs/common';
import {
  ItemRepository,
  ItemHeadRepository,
  ItemGroupRepository,
  HsnRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { SyncRemarks } from '@shareable/enum/sync-remarks.enum';
import {
  HsnDataDto,
  ItemDataDto,
  ItemGroupDataDto,
  ItemHeadDataDto,
  SyncItemReqDto,
  SyncItemHeadReqDto,
  SyncItemGroupReqDto,
  SyncHsnReqDto,
  GetItemsReqDto,
} from './dto/req';
import {
  GetItemsResDto,
  SyncHsnResDto,
  SyncItemGroupResDto,
  SyncItemHeadResDto,
  SyncItemResDto,
  UpdateItemStatusResDto,
} from './dto/res';
import { AuthRequest } from '@shareable/interface';
import { ItemGroupEntity, ItemHeadEntity } from '@shareable/database/entities';
import { Workbook } from 'exceljs';
import { Response } from 'express';
import { SyncStatus, SyncTable } from '@shareable/enum';
import { Logger } from '@shareable/logger';
import {
  buildSyncErrorResponse,
  getSyncErrorMessage,
  parseBulkUpsertError,
} from '@shareable/utils';

@Injectable()
export class ItemService {
  constructor(
    private readonly itemRepository: ItemRepository,
    private readonly itemHeadRepository: ItemHeadRepository,
    private readonly itemGroupRepository: ItemGroupRepository,
    private readonly hsnRepository: HsnRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly syncThirdPartyService: SyncThirdPartyService,
  ) {}

  async syncItems(dto: SyncItemReqDto): Promise<SyncItemResDto> {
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
          ITM_CODE: [],
        },
        error: '',
      };
    }

    const itemsToUpsert = data.map((item) => ({
      id: `${cloud_code}_${item.ITM_CODE}`,
      manufacturerCode: cloud_code,
      itemCode: item?.ITM_CODE,
      itemName: item?.ITM_NAME,
      itemGroupCode: item?.IGP_CODE,
      itemHeadCode: item?.IHD_CODE,
      hsnCode: item?.HSN_CODE,
      itemUnit: item?.ITM_UNIT,
      isActive: item?.IS_ACTIVE ?? true,
    }));

    try {
      await this.itemRepository.upsert(itemsToUpsert, ['id']);
    } catch (error) {
      Logger.error(getSyncErrorMessage(error), 'ItemService.syncItems');
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'ITM_CODE',
          itemDataDtoClass: ItemDataDto,
          getIdentifier: (index) => data[index]?.ITM_CODE,
        }),
        'ITM_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.ITEM_MASTER,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: itemsToUpsert.length,
        ITM_CODE: itemsToUpsert.map((item) => item?.itemCode),
      },
      error: '',
    };
  }

  async syncItemHeads(dto: SyncItemHeadReqDto): Promise<SyncItemHeadResDto> {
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
          IHD_CODE: [],
        },
        error: '',
      };
    }

    const itemHeadsToUpsert = data.map((itemHead) => ({
      id: `${cloud_code}_${itemHead.IHD_CODE}`,
      manufacturerCode: cloud_code,
      itemHeadCode: itemHead?.IHD_CODE,
      itemHeadName: itemHead?.IHD_NAME,
    }));

    try {
      await this.itemHeadRepository.upsert(itemHeadsToUpsert, ['id']);
    } catch (error) {
      Logger.error(getSyncErrorMessage(error), 'ItemService.syncItemHeads');
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'IHD_CODE',
          itemDataDtoClass: ItemHeadDataDto,
          getIdentifier: (index) => data[index]?.IHD_CODE,
        }),
        'IHD_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.ITEM_HEAD,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: itemHeadsToUpsert.length,
        IHD_CODE: itemHeadsToUpsert.map((itemHead) => itemHead?.itemHeadCode),
      },
      error: '',
    };
  }

  async syncItemGroups(dto: SyncItemGroupReqDto): Promise<SyncItemGroupResDto> {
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
          IGP_CODE: [],
        },
        error: '',
      };
    }

    const itemGroupsToUpsert = data.map((itemGroup) => ({
      id: `${cloud_code}_${itemGroup.IGP_CODE}`,
      manufacturerCode: cloud_code,
      itemGroupCode: itemGroup?.IGP_CODE,
      itemGroupName: itemGroup?.IGP_NAME,
      itemHeadCode: itemGroup?.IHD_CODE,
    }));

    try {
      await this.itemGroupRepository.upsert(itemGroupsToUpsert, ['id']);
    } catch (error) {
      Logger.error(getSyncErrorMessage(error), 'ItemService.syncItemGroups');
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'IGP_CODE',
          itemDataDtoClass: ItemGroupDataDto,
          getIdentifier: (index) => data[index]?.IGP_CODE,
        }),
        'IGP_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.ITEM_GROUP,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: itemGroupsToUpsert.length,
        IGP_CODE: itemGroupsToUpsert.map(
          (itemGroup) => itemGroup?.itemGroupCode,
        ),
      },
      error: '',
    };
  }

  async syncHsn(dto: SyncHsnReqDto): Promise<SyncHsnResDto> {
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
          HSN_CODE: [],
        },
        error: '',
      };
    }

    const hsnToUpsert = data.map((hsn) => ({
      id: `${cloud_code}_${hsn.HSN_CODE}`,
      manufacturerCode: cloud_code,
      hsnCode: hsn?.HSN_CODE,
      hsnDescription: hsn?.HSN_DESC,
      gstRate: hsn?.GST_RATE,
      hsnType: hsn?.HSN_TYPE,
      gstRate1: hsn?.GST_RAT1,
      gstCess: hsn?.GST_CESS,
    }));

    try {
      await this.hsnRepository.upsert(hsnToUpsert, ['id']);
    } catch (error) {
      Logger.error(getSyncErrorMessage(error), 'ItemService.syncHsn');
      return buildSyncErrorResponse(
        parseBulkUpsertError(error, {
          identifierField: 'HSN_CODE',
          itemDataDtoClass: HsnDataDto,
          getIdentifier: (index) => data[index]?.HSN_CODE,
        }),
        'HSN_CODE',
      );
    }

    await this.syncThirdPartyService.thirdPartySyncStatus(
      cloud_code,
      SyncTable.HSN_MASTER,
      SyncStatus.SUCCESS,
      SyncRemarks.UPLOAD,
    );

    return {
      status: 1,
      data: {
        record_count: hsnToUpsert.length,
        HSN_CODE: hsnToUpsert.map((hsn) => hsn?.hsnCode),
      },
      error: '',
    };
  }

  async getItems(
    query: GetItemsReqDto,
    req: AuthRequest,
  ): Promise<GetItemsResDto> {
    try {
      const manufacturerCode = req.user.id;
      const { search, limit, page } = query;

      const limitNum = limit || 10;
      const pageNum = page || 1;

      const queryBuilder = this.itemRepository
        .createQueryBuilder('item')
        .where('item.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        })
        .leftJoin(
          ItemGroupEntity,
          'itemGroup',
          'item.manufacturerCode = itemGroup.manufacturerCode AND item.itemGroupCode = itemGroup.itemGroupCode',
        )
        .leftJoin(
          ItemHeadEntity,
          'itemHead',
          'item.manufacturerCode = itemHead.manufacturerCode AND item.itemHeadCode = itemHead.itemHeadCode',
        );

      // Select specific columns
      queryBuilder.select([
        'item.id AS "id"',
        'item.itemCode AS "itemCode"',
        'item.itemName AS "itemName"',
        'item.hsnCode AS "hsnCode"',
        'item.itemUnit AS "itemUnit"',
        'itemGroup.itemGroupName AS "itemGroup"',
        'itemHead.itemHeadName AS "itemCategory"',
        'item.isActive AS "isActive"',
      ]);

      if (search && search.trim() !== '') {
        queryBuilder.andWhere(
          '(LOWER(item.itemCode) LIKE LOWER(:search) OR LOWER(item.itemName) LIKE LOWER(:search))',
          { search: `%${search}%` },
        );
      }

      // Total count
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
        message: 'List of items fetched successfully',
        data,
        meta: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
        },
      };
    } catch (error) {
      Logger.error(error.message, 'getItems');
      throw error;
    }
  }

  async exportItemsToExcel(req: AuthRequest, res: Response): Promise<void> {
    try {
      const manufacturerCode = req.user.id;
      const queryBuilder = this.itemRepository
        .createQueryBuilder('item')
        .where('item.manufacturerCode = :manufacturerCode', {
          manufacturerCode,
        })
        .leftJoin(
          ItemGroupEntity,
          'itemGroup',
          'item.manufacturerCode = itemGroup.manufacturerCode AND item.itemGroupCode = itemGroup.itemGroupCode',
        )
        .leftJoin(
          ItemHeadEntity,
          'itemHead',
          'item.manufacturerCode = itemHead.manufacturerCode AND item.itemHeadCode = itemHead.itemHeadCode',
        );

      // Select specific columns
      queryBuilder.select([
        'item.itemCode AS "itemCode"',
        'item.itemName AS "itemName"',
        'item.hsnCode AS "hsnCode"',
        'item.itemUnit AS "itemUnit"',
        'itemGroup.itemGroupName AS "itemGroup"',
        'itemHead.itemHeadName AS "itemCategory"',
        'item.isActive AS "isActive"',
      ]);

      // Execute query
      const rawData = await queryBuilder.getRawMany();
      const data = rawData.map((item) => {
        item.isActive = item.isActive === 1;
        return item;
      });

      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Items list');

      worksheet.columns = [
        { header: 'SR. NO.', key: 'srNo', width: 10 },
        { header: 'ITEM CODE', key: 'itemCode', width: 20 },
        { header: 'ITEM NAME', key: 'itemName', width: 20 },
        { header: 'HSN CODE', key: 'hsnCode', width: 20 },
        { header: 'ITEM UNIT', key: 'itemUnit', width: 20 },
        { header: 'ITEM GROUP', key: 'itemGroup', width: 20 },
        { header: 'ITEM CATEGORY', key: 'itemCategory', width: 20 },
        { header: 'IS ACTIVE', key: 'isActive', width: 20 },
      ];

      data.forEach((item, index) => {
        worksheet.addRow({
          srNo: index + 1,
          itemCode: item.itemCode,
          itemName: item.itemName,
          hsnCode: item.hsnCode,
          itemUnit: item.itemUnit,
          itemGroup: item.itemGroup,
          itemCategory: item.itemCategory,
          isActive: item.isActive,
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      const fileName = `Items-List_${new Date()
        .toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' })
        .replace(' ', 'T')
        .replace(/:/g, '-')}.xlsx`;
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${fileName}"`,
      );

      await workbook.xlsx.write(res);
    } catch (error) {
      Logger.error(error.message, 'exportItemsToExcel');
      throw error;
    }
  }

  async updateItemStatus(
    id: string,
    req: AuthRequest,
  ): Promise<UpdateItemStatusResDto> {
    try {
      const manufacturerCode = req.user.id;

      const item = await this.itemRepository.findOne({
        where: {
          id,
          manufacturerCode: String(manufacturerCode),
        },
      });

      if (!item) {
        throw new NotFoundException(`Item with ID ${id} not found`);
      }

      item.isActive = !item.isActive;
      await this.itemRepository.save(item);

      return {
        itemCode: item.itemCode,
        isActive: item.isActive,
      };
    } catch (error) {
      Logger.error(error.message, 'updateItemStatus');
      throw error;
    }
  }
}
