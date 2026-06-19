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
import { CompanyService } from './company.service';
import { SyncCompanyReqDto, CompanyListReqDto } from './dto/req';
import { CompanyListResDto, SyncCompanyResDto } from './dto/res';
import { JwtGuard, SyncApiKeyGuard } from '@shareable/auth';
import { SyncExceptionFilter } from '@shareable/exception';
import { Response as ExpressResponse } from 'express';
import { AuthRequest } from '@shareable/interface';

@ApiTags('Company')
@Controller('company')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Post('sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'CMP_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync company data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncCompanyResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Companies synced successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncCompanies(
    @Body() dto: SyncCompanyReqDto,
  ): Promise<SyncCompanyResDto> {
    return this.companyService.syncCompanies(dto);
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List companies with search and pagination',
  })
  @ApiOkResponse({ type: CompanyListResDto, description: 'List of companies' })
  async getCompanies(
    @Query() query: CompanyListReqDto,
    @Req() req: AuthRequest,
  ): Promise<CompanyListResDto> {
    return this.companyService.getCompaniesList(query, req);
  }

  @Get('excel/export')
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Export company list Excel sheet' })
  @ApiResponse({ status: 200, description: 'Excel file created' })
  async exportToExcel(@Res() res: ExpressResponse, @Req() req: AuthRequest) {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    return await this.companyService.exportToExcel(res, req);
  }
}
