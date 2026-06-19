import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  Req,
  Res,
  UseFilters,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { LotService } from './lot.service';
import {
  LotListFeaturesReqDto,
  SyncLotReqDto,
  UpdateLotIsActiveReqDto,
} from './dto/req';
import {
  LotListResDto,
  SyncLotResDto,
  UpdateLotIsActiveResDto,
} from './dto/res';
import { JwtGuard, SyncApiKeyGuard } from '@shareable/auth';
import { SyncExceptionFilter } from '@shareable/exception';
import { AuthRequest } from '@shareable/interface';
import { ClassConstructor } from 'class-transformer';
import { Response as ExpressResponse } from 'express';
import { Response } from '@shareable/response.interceptor';

@ApiTags('Lot')
@Controller('lot')
export class LotController {
  constructor(private readonly lotService: LotService) {}

  @Post('sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'LOT_NMBR' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync lot data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncLotResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Lots synced successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncLots(@Body() dto: SyncLotReqDto): Promise<SyncLotResDto> {
    return this.lotService.syncLots(dto);
  }

  @Get('excel/export')
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Export Lots list Excel sheet' })
  @ApiResponse({ status: 200, description: 'Excel file downloaded' })
  async exportToExcel(
    @Req() req: AuthRequest,
    @Res() res: ExpressResponse,
  ): Promise<void> {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    return await this.lotService.exportLotListToExcel(req, res);
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get lot list' })
  @ApiOkResponse({
    type: LotListResDto,
    description: 'Lot list fetched successfully',
  })
  async getLotList(
    @Query() query: LotListFeaturesReqDto,
    @Req() req: AuthRequest,
  ): Promise<LotListResDto> {
    return this.lotService.getLotList(query, req);
  }

  @Patch(':id/update-isActive')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @ApiOperation({ summary: 'Update lot isActive status' })
  @ApiResponse({
    type: UpdateLotIsActiveResDto,
    status: 200,
    description: 'Lot status updated successfully',
  })
  @Response(
    UpdateLotIsActiveResDto as ClassConstructor<any>,
    'Lot status updated successfully',
  )
  async updateLotIsActive(
    @Body() body: UpdateLotIsActiveReqDto,
    @Param('id') id: string,
  ): Promise<UpdateLotIsActiveResDto> {
    return this.lotService.updateLotIsActive(body, id);
  }
}
