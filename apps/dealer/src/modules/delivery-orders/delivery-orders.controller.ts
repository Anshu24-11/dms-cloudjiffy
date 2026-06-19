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
  UseGuards,
} from '@nestjs/common';
import { DeliveryOrdersService } from './delivery-orders.service';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { AuthRequest } from '@shareable/interface';
import { JwtGuard } from '@shareable/auth';
import { Response } from '@shareable/response.interceptor';
import {
  OrderDetailResDto,
  OrderDropdownResDto,
  CreateDeliveryOrderResDto,
  PaymentTermsDropdownResDto,
  GetDeliveryListResDto,
  UpdatedDeliveryOrderResDto,
  DoDataResDto,
} from './dto/res';
import {
  CreateDeliveryOrderDto,
  DeliveryOrderListReqDto,
  UpdateDeliveryOrderDto,
} from './dto/req';
import { Response as ExpressResponse } from 'express';

@ApiTags('Delivery Orders Management')
@Controller(':manufacturerCode/delivery-orders')
@UseGuards(JwtGuard)
@ApiBearerAuth()
@ApiParam({
  name: 'manufacturerCode',
  description: 'Manufacturer Code',
  required: true,
  example: 'TK0001',
})
export class DeliveryOrdersController {
  constructor(private readonly deliveryOrdersService: DeliveryOrdersService) {}

  @Get('order-dropdown')
  @Response(OrderDropdownResDto, 'Order numbers fetched successfully')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get order number dropdown',
    description:
      'Returns a list of order numbers for the given manufacturer, used to populate dropdowns.',
  })
  @ApiOkResponse({
    description: 'List of order numbers fetched successfully.',
    type: [OrderDropdownResDto],
  })
  orderNumberDropdown(
    @Param('manufacturerCode') manufacturerCode: string,
    @Req() req: AuthRequest,
  ): Promise<OrderDropdownResDto[]> {
    const dealerCode = String(req.user.id);

    return this.deliveryOrdersService.orderNumberDropdown(
      manufacturerCode,
      dealerCode,
    );
  }

  @Get(':orderNumber/order-details')
  @Response(OrderDetailResDto, 'Order details fetched successfully')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get order details',
    description:
      'Returns the details of a specific order for the given manufacturer and order number.',
  })
  @ApiOkResponse({
    description: 'Order details fetched successfully.',
    type: OrderDetailResDto,
  })
  orderDetails(
    @Param('manufacturerCode') manufacturerCode: string,
    @Param('orderNumber') orderNumber: string,
    @Req() req: AuthRequest,
  ): Promise<OrderDetailResDto> {
    const dealerCode = String(req.user.id);

    return this.deliveryOrdersService.orderDetails(
      manufacturerCode,
      dealerCode,
      orderNumber,
    );
  }

  @Post('create-delivery-order')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create delivery order' })
  @ApiOkResponse({
    description: 'Delivery order created successfully',
    type: CreateDeliveryOrderResDto,
  })
  @Response(CreateDeliveryOrderResDto, 'Delivery order created successfully')
  createDeliveryOrder(
    @Req() req: AuthRequest,
    @Param('manufacturerCode') manufacturerCode: string,
    @Body() dto: CreateDeliveryOrderDto,
  ): Promise<CreateDeliveryOrderResDto> {
    const dealerCode = String(req.user.id);
    return this.deliveryOrdersService.createDeliveryOrder(
      dto,
      dealerCode,
      manufacturerCode,
    );
  }

  @Get('payment-terms-dropdown')
  @HttpCode(HttpStatus.OK)
  @Response(PaymentTermsDropdownResDto, 'Payment terms fetched successfully')
  @ApiOperation({
    summary: 'Get payment terms dropdown',
    description:
      'Returns a list of payment terms for the given manufacturer, used to populate dropdowns.',
  })
  @ApiOkResponse({
    description: 'List of payment terms fetched successfully.',
    type: [PaymentTermsDropdownResDto],
  })
  paymentTermsDropdown(
    @Param('manufacturerCode') manufacturerCode: string,
  ): Promise<PaymentTermsDropdownResDto[]> {
    return this.deliveryOrdersService.paymentTermsDropdown(manufacturerCode);
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get delivery order list',
    description:
      'Returns a list of delivery orders for the given manufacturer, used to populate dropdowns.',
  })
  @ApiOkResponse({
    description: 'List of delivery orders fetched successfully.',
    type: GetDeliveryListResDto,
  })
  deliveryOrderList(
    @Param('manufacturerCode') manufacturerCode: string,
    @Query() query: DeliveryOrderListReqDto,
    @Req() req: AuthRequest,
  ): Promise<GetDeliveryListResDto> {
    const dealerCode = String(req.user.id);
    return this.deliveryOrdersService.deliveryOrderList(
      manufacturerCode,
      dealerCode,
      query,
    );
  }

  @Patch('update-delivery-order/:id')
  @HttpCode(HttpStatus.OK)
  @Response(UpdatedDeliveryOrderResDto, 'Delivery order updated successfully')
  @ApiOperation({
    summary: 'Update delivery order',
    description:
      'Update the delivery order for the given manufacturer and delivery order number.',
  })
  @ApiParam({
    name: 'id',
    description:
      'Unique identifier of the delivery order (delivery order number).',
    required: true,
    example: '1',
    type: String,
  })
  @ApiOkResponse({
    description: 'Delivery order updated successfully.',
    type: UpdatedDeliveryOrderResDto,
  })
  updateDeliveryOrder(
    @Param('manufacturerCode') manufacturerCode: string,
    @Param('id') id: string,
    @Body() dto: UpdateDeliveryOrderDto,
    @Req() req: AuthRequest,
  ): Promise<UpdatedDeliveryOrderResDto> {
    const dealerCode = req.user.id.toString();
    return this.deliveryOrdersService.updateDeliveryOrder(
      manufacturerCode,
      dealerCode,
      id,
      dto,
    );
  }

  @Get('excel/export')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Export delivery orders to Excel .xlsx File' })
  @ApiOkResponse({ description: 'Delivery orders exported successfully' })
  exportToExcel(
    @Param('manufacturerCode') manufacturerCode: string,
    @Req() req: AuthRequest,
    @Res() res: ExpressResponse,
  ) {
    const dealerCode = String(req.user.id);
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    return this.deliveryOrdersService.exportToExcel(
      manufacturerCode,
      dealerCode,
      res,
    );
  }

  @Get(':id/details')
  @HttpCode(HttpStatus.OK)
  @Response(DoDataResDto, 'Delivery order details fetched successfully')
  @ApiOperation({
    summary: 'Get delivery order details',
    description:
      'Returns the delivery order details for the given manufacturer and order number.',
  })
  @ApiOkResponse({
    description: 'Delivery order details fetched successfully.',
    type: DoDataResDto,
  })
  @ApiParam({
    name: 'id',
    description:
      'Unique identifier of the delivery order (delivery order number).',
    required: true,
    example: '1',
    type: String,
  })
  deliveryOrderDetails(
    @Param('manufacturerCode') manufacturerCode: string,
    @Req() req: AuthRequest,
    @Param('id') id: string,
  ): Promise<DoDataResDto> {
    const dealerCode = String(req.user.id);
    return this.deliveryOrdersService.deliveryOrderDetails(
      manufacturerCode,
      dealerCode,
      id,
    );
  }
}
