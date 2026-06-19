import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Query,
  Req,
  Res,
  UseFilters,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtGuard, SyncApiKeyGuard } from '@shareable/auth';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { AuthRequest } from '@shareable/interface';
import { Response } from '@shareable/response.interceptor';
import {
  GetFiltersResDto,
  GetOrderListResDto,
  GetOrdersResDto,
} from './dto/res';
import { GetOrdersReqDto, GetQueryDto } from './dto/req';
import { Response as ExpressResponse } from 'express';
import { SyncExceptionFilter } from '@shareable/exception';

@ApiTags('Order Management')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get('filters')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get filters for orders list' })
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @Response(GetFiltersResDto, 'Filters fetched successfully')
  @ApiOkResponse({
    type: GetFiltersResDto,
    description: 'Filters fetched successfully',
  })
  getFilters(@Req() req: AuthRequest): Promise<GetFiltersResDto> {
    return this.ordersService.getFilters(req);
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @ApiOkResponse({
    type: GetOrderListResDto,
    description: 'Order list fetched successfully',
  })
  @ApiOperation({
    summary: 'Get order list with features like filters, search and pagination',
  })
  getList(
    @Req() req: AuthRequest,
    @Query() query: GetQueryDto,
  ): Promise<GetOrderListResDto> {
    return this.ordersService.getList(req, query);
  }

  @Get('excel/export')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Export order list to Excel file in .xlsx format',
  })
  @ApiOkResponse({
    description: 'Order list exported to Excel successfully',
  })
  exportExcel(
    @Req() req: AuthRequest,
    @Res() res: ExpressResponse,
  ): Promise<void> {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    return this.ordersService.exportOrderListToExcel(req, res);
  }

  @Get('/api/v1/data')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter())
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get orders based on filters' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    description: 'Orders fetched successfully',
    type: GetOrdersResDto,
  })
  async getOrders(@Query() query: GetOrdersReqDto): Promise<GetOrdersResDto> {
    return this.ordersService.getOrders(query);
  }
}
