import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Query,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { DeliveryOrdersService } from './delivery-orders.service';
import { JwtGuard, SyncApiKeyGuard } from '@shareable/auth';
import {
  ApiBearerAuth,
  ApiTags,
  ApiOperation,
  ApiHeader,
  ApiOkResponse,
} from '@nestjs/swagger';
import { AuthRequest } from '@shareable/interface';
import { QueryListReqDto, GetDeliveryOrdersReqDto } from './dto/req';
import { GetDeliveryListResDto, DeliveryOrderResDto } from './dto/res';
import { Response } from 'express';
import { UseFilters } from '@nestjs/common';
import { SyncExceptionFilter } from '@shareable/exception';

@ApiTags('Delivery Orders Management')
@Controller('delivery-orders')
export class DeliveryOrdersController {
  constructor(private readonly deliveryOrdersService: DeliveryOrdersService) {}

  @Get()
  @UseGuards(JwtGuard)
  @ApiOperation({ summary: 'Get list of delivery orders' })
  @ApiBearerAuth()
  @ApiOkResponse({
    type: GetDeliveryListResDto,
    description: 'List of delivery orders',
  })
  @HttpCode(HttpStatus.OK)
  findAll(
    @Req() req: AuthRequest,
    @Query() query: QueryListReqDto,
  ): Promise<GetDeliveryListResDto> {
    return this.deliveryOrdersService.findAll(req, query);
  }

  @Get('excel/export')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Export delivery orders to Excel .xlsx File' })
  @ApiOkResponse({ description: 'Delivery orders exported successfully' })
  exportToExcel(@Req() req: AuthRequest, @Res() res: Response) {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    return this.deliveryOrdersService.exportToExcel(req, res);
  }

  @Get('api/v1/data')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter())
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get delivery orders based on filters' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for authentication',
    required: true,
  })
  @ApiOkResponse({
    description: 'Delivery orders fetched successfully',
    type: DeliveryOrderResDto,
  })
  async getDeliveryOrders(
    @Query() query: GetDeliveryOrdersReqDto,
  ): Promise<DeliveryOrderResDto> {
    return this.deliveryOrdersService.getDeliveryOrders(query);
  }
}
