import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  Query,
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
import { PaymentTermService } from './payment-term.service';
import { SyncPaymentTermReqDto, PaymentTermListReqDto } from './dto/req';
import { SyncPaymentTermResDto, PaymentTermListResDto } from './dto/res';
import { SyncApiKeyGuard, JwtGuard } from '@shareable/auth';
import { SyncExceptionFilter } from '@shareable/exception';
import { AuthRequest } from '@shareable/interface';
import { Response as ExpressResponse } from 'express';

@ApiTags('Payment Term')
@Controller('payment-term')
export class PaymentTermController {
  constructor(private readonly paymentTermService: PaymentTermService) {}

  @Post('sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'PAY_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync payment term data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncPaymentTermResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncPaymentTerms(
    @Body() dto: SyncPaymentTermReqDto,
  ): Promise<SyncPaymentTermResDto> {
    return this.paymentTermService.syncPaymentTerms(dto);
  }

  @Get('excel/export')
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Export payment terms Excel sheet' })
  @ApiResponse({ status: 200, description: 'Excel file created' })
  async exportPaymentTerms(
    @Res() res: ExpressResponse,
    @Req() req: AuthRequest,
  ) {
    return this.paymentTermService.exportPaymentTerms(res, req);
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List payment terms with search and pagination',
  })
  @ApiOkResponse({
    type: PaymentTermListResDto,
    description: 'List of payment terms',
  })
  async getPaymentTerms(
    @Query() query: PaymentTermListReqDto,
    @Req() req: AuthRequest,
  ): Promise<PaymentTermListResDto> {
    return this.paymentTermService.getPaymentTermsList(query, req);
  }
}
