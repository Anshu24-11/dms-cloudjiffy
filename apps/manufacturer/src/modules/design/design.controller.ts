import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Query,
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
import { DesignService } from './design.service';
import { DesignListReqDto, SyncDesignReqDto } from './dto/req';
import { DesignListResDto, SyncDesignResDto } from './dto/res';
import { JwtGuard, SyncApiKeyGuard } from '@shareable/auth';
import { SyncExceptionFilter } from '@shareable/exception';
import { Response } from 'express';
import { AuthRequest } from '@shareable/interface';

@ApiTags('Design')
@Controller('design')
export class DesignController {
  constructor(private readonly designService: DesignService) {}

  @Post('sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'DEG_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync design data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncDesignResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Designs synced successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncDesigns(@Body() dto: SyncDesignReqDto): Promise<SyncDesignResDto> {
    return this.designService.syncDesigns(dto);
  }

  @Get('list')
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Design list with search and pagination' })
  @ApiOkResponse({ type: DesignListResDto })
  async getDesignList(
    @Query() dto: DesignListReqDto,
    @Req() req: AuthRequest,
  ): Promise<DesignListResDto> {
    return this.designService.getDesignList(dto, req);
  }

  @Get('excel/export')
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @ApiOperation({ summary: 'Export design list to excel' })
  @ApiOkResponse({
    description: 'Excel file exported successfully',
  })
  async getDesignListExcel(
    @Req() req: AuthRequest,
    @Res() res: Response,
  ): Promise<void> {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    await this.designService.getDesignListExcel(req, res);
  }
}
