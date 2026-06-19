import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseFilters,
  UseGuards,
} from '@nestjs/common';
import { LedMasterService } from './led-master.service';
import {
  ApiHeader,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { SyncExceptionFilter } from '@shareable/exception';
import { SyncApiKeyGuard } from '@shareable/auth';
import { SyncLedMasterResDto } from './dto/res/sync-led-master-res.dto';
import { SyncLedMasterReqDto } from './dto/req';

@ApiTags('Led Master')
@Controller('led-master')
export class LedMasterController {
  constructor(private readonly ledMasterService: LedMasterService) {}

  @Post('sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'LED_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync LED Master data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncLedMasterResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncLedMasters(
    @Body() dto: SyncLedMasterReqDto,
  ): Promise<SyncLedMasterResDto> {
    return this.ledMasterService.syncLedMasters(dto);
  }
}
