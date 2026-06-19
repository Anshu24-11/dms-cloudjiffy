import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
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
import { SubGradeService } from './sub-grade.service';
import { SubgradeListReqDto, SyncSubGradeReqDto } from './dto/req';
import { SubgradeListResDto, SyncSubGradeResDto } from './dto/res';
import { JwtGuard, SyncApiKeyGuard } from '@shareable/auth';
import { SyncExceptionFilter } from '@shareable/exception';
import { AuthRequest } from '@shareable/interface';
import { Response } from 'express';

@ApiTags('Sub-Grade')
@Controller('sub-grade')
export class SubGradeController {
  constructor(private readonly subGradeService: SubGradeService) {}

  @Post('sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'SUB_GCOD' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync sub-grade data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncSubGradeResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Sub-grades synced successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncSubGrades(
    @Body() dto: SyncSubGradeReqDto,
  ): Promise<SyncSubGradeResDto> {
    return this.subGradeService.syncSubGrades(dto);
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get sub grade list' })
  @ApiOkResponse({
    type: SubgradeListResDto,
    description: 'Sub grade list fetched successfully',
  })
  async getSubGradeList(
    @Query() query: SubgradeListReqDto,
    @Req() req: AuthRequest,
  ): Promise<SubgradeListResDto> {
    return this.subGradeService.getSubGradesByManufacturer(req, query);
  }

  @Get('excel/export')
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Export sub grade list to Excel' })
  @ApiResponse({
    status: 200,
    description: 'Sub grade list exported successfully',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  async exportSubGradeList(@Req() req: AuthRequest, @Res() res: Response) {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    return this.subGradeService.getSubGradeListExcel(req, res);
  }
}
