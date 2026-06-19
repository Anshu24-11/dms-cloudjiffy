import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseFilters,
  UseGuards,
} from '@nestjs/common';
import { PriceListService } from './price-list.service';
import {
  ApiHeader,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { SyncApiKeyGuard } from '@shareable/auth';
import { SyncExceptionFilter } from '@shareable/exception';
import { SyncPriceListReqDto } from './dto/req';
import { SyncPriceListResDto } from './dto/res';

@Controller('price-list')
@ApiTags('Price List')
export class PriceListController {
  constructor(private readonly priceListService: PriceListService) {}

  @Post('sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'EFF_DATE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync price list data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncPriceListResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Price lists synced successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncPriceList(
    @Body() dto: SyncPriceListReqDto,
  ): Promise<SyncPriceListResDto> {
    return this.priceListService.syncPriceList(dto);
  }
}
