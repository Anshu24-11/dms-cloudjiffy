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
import { GradeService } from './grade.service';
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
import { JwtGuard, SyncApiKeyGuard } from '@shareable/auth';
import { SyncGradeResDto } from './dto/res/sync-grade-res.dto';
import { GradeListReqDto, SyncGradeReqDto } from './dto/req';
import { AuthRequest } from '@shareable/interface';
import { GradeListResDto } from './dto/res';
import { Response } from 'express';

@ApiTags('Grade')
@Controller('grade')
export class GradeController {
  constructor(private readonly gradeService: GradeService) {}

  @Post('sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'GRD_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync Grade data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncGradeResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncGrades(@Body() dto: SyncGradeReqDto): Promise<SyncGradeResDto> {
    return this.gradeService.syncGrades(dto);
  }

  @Get()
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get grades list' })
  @ApiResponse({
    status: 200,
    type: GradeListResDto,
    description: 'Grades fetched successfully',
  })
  async getGrades(
    @Query() dto: GradeListReqDto,
    @Req() req: AuthRequest,
  ): Promise<GradeListResDto> {
    return this.gradeService.getGrades(dto, req);
  }

  @Get('excel/export')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Export grades to Excel' })
  @ApiResponse({
    status: 200,
    description: 'Grades list excel created successfully',
  })
  async exportGrades(
    @Req() req: AuthRequest,
    @Res() res: Response,
  ): Promise<void> {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    return this.gradeService.getGradesToExcel(req, res);
  }
}
