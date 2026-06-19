import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseFilters,
  UseGuards,
  Req,
  Query,
  Get,
  Res,
  Param,
  Patch,
} from '@nestjs/common';
import { ItemService } from './item.service';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { SyncExceptionFilter } from '@shareable/exception';
import { SyncApiKeyGuard, JwtGuard } from '@shareable/auth';
import { AuthRequest } from '@shareable/interface';
import {
  SyncItemReqDto,
  SyncItemHeadReqDto,
  SyncItemGroupReqDto,
  SyncHsnReqDto,
  GetItemsReqDto,
} from './dto/req';
import {
  SyncItemResDto,
  SyncItemHeadResDto,
  SyncItemGroupResDto,
  SyncHsnResDto,
  GetItemsResDto,
  UpdateItemStatusResDto,
} from './dto/res';
import { Response as ExpressResponse } from 'express';
import { Response } from '@shareable/response.interceptor';

@ApiTags('Item')
@Controller('item')
export class ItemController {
  constructor(private readonly itemService: ItemService) {}

  @Post('sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'ITM_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync Item data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncItemResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncItems(@Body() dto: SyncItemReqDto): Promise<SyncItemResDto> {
    return this.itemService.syncItems(dto);
  }

  @Post('head/sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'IHD_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync Item Head data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncItemHeadResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Item Head synced successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncItemHeads(
    @Body() dto: SyncItemHeadReqDto,
  ): Promise<SyncItemHeadResDto> {
    return this.itemService.syncItemHeads(dto);
  }

  @Post('group/sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'IGP_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync Item Group data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncItemGroupResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Item Group synced successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncItemGroups(
    @Body() dto: SyncItemGroupReqDto,
  ): Promise<SyncItemGroupResDto> {
    return this.itemService.syncItemGroups(dto);
  }

  @Post('hsn/sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'HSN_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync HSN data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncHsnResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'HSN synced successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncHsn(@Body() dto: SyncHsnReqDto): Promise<SyncHsnResDto> {
    return this.itemService.syncHsn(dto);
  }

  @Get('list')
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get Item list with search and pagination' })
  @ApiOkResponse({
    type: GetItemsResDto,
    description: 'Item list fetched successfully',
  })
  @ApiUnauthorizedResponse({
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: 404,
    description: 'Item not found',
  })
  async getItems(
    @Query() query: GetItemsReqDto,
    @Req() req: AuthRequest,
  ): Promise<GetItemsResDto> {
    return this.itemService.getItems(query, req);
  }

  @Get('excel/export')
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @ApiOperation({ summary: 'Export Item list to excel' })
  @ApiOkResponse({ description: 'Excel file created.' })
  @ApiUnauthorizedResponse({
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: 404,
    description: 'Item not found',
  })
  async exportItemsToExcel(
    @Req() req: AuthRequest,
    @Res() res: ExpressResponse,
  ): Promise<void> {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    await this.itemService.exportItemsToExcel(req, res);
  }

  @Patch(':id/update-isActive')
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update Item active/inactive status' })
  @ApiOkResponse({
    type: UpdateItemStatusResDto,
    description: 'Item status updated successfully',
  })
  @Response(UpdateItemStatusResDto, 'Item status updated successfully')
  async updateStatus(
    @Param('id') id: string,
    @Req() req: AuthRequest,
  ): Promise<UpdateItemStatusResDto> {
    return this.itemService.updateItemStatus(id, req);
  }
}
