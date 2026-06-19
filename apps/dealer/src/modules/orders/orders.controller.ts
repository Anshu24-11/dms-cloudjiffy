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
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { JwtGuard } from '@shareable/auth';
import {
  BillingPartyDto,
  CreateOrderResDto,
  EditOrderDataResDto,
  GetOrderListResDto,
  GradeDto,
  ItemNameDto,
  LotNoDTO,
  PartyGroupDto,
  PartyNameDto,
  RateDto,
  SubGradeDto,
  OrderConfigResDto,
  updateOrderResDto,
} from './dto/res';
import { AuthRequest } from '@shareable/interface';
import {
  CreateOrderDto,
  GetDropDownLotNoDto,
  GetOrderListReqDto,
  GetDropDownPartyNameDto,
  GetDropDownRateDto,
  GetDropDownSubGradeDto,
  ManufacturerCodeDto,
  updateOrderDto,
} from './dto/req';
import { Response } from '@shareable/response.interceptor';
import { Response as ExpressResponse } from 'express';

@ApiTags('Order Management')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get order list with features like filters, search and pagination',
  })
  @ApiOkResponse({
    type: GetOrderListResDto,
    description: 'Order list fetched successfully',
  })
  async getList(
    @Req() req: AuthRequest,
    @Query() query: GetOrderListReqDto,
  ): Promise<GetOrderListResDto> {
    return await this.ordersService.getList(req, query);
  }

  @Get('dropdown/billingParty')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get dropdown for Billing party' })
  @ApiOkResponse({
    type: BillingPartyDto,
    isArray: true,
    description: 'Billing party data fetched successfully',
  })
  @Response(BillingPartyDto, 'Billing party data fetched successfully')
  async billingParty(
    @Req() req: AuthRequest,
    @Query() query: ManufacturerCodeDto,
  ): Promise<BillingPartyDto[]> {
    return await this.ordersService.billingParty(req, query);
  }

  @Get('dropdown/partyGroup')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get dropdown for Party group' })
  @Response(PartyGroupDto, 'Party group data fetched successfully')
  @ApiOkResponse({
    type: PartyGroupDto,
    isArray: true,
    description: 'Party group data fetched successfully',
  })
  async partyGroup(
    @Req() req: AuthRequest,
    @Query() query: ManufacturerCodeDto,
  ): Promise<PartyGroupDto[]> {
    return await this.ordersService.partyGroup(req, query);
  }

  @Get('dropdown/partyName')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get dropdown for Party name' })
  @Response(PartyNameDto, 'Party name data fetched successfully')
  @ApiOkResponse({
    type: PartyNameDto,
    isArray: true,
    description: 'Party name data fetched successfully',
  })
  async partyName(
    @Req() req: AuthRequest,
    @Query() query: GetDropDownPartyNameDto,
  ): Promise<PartyNameDto[]> {
    return await this.ordersService.partyName(req, query);
  }

  @Get('dropdown/itemName')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get dropdown for Item name' })
  @Response(ItemNameDto, 'Item name data fetched successfully')
  @ApiOkResponse({
    type: ItemNameDto,
    isArray: true,
    description: 'Item name data fetched successfully',
  })
  async itemName(
    @Req() req: AuthRequest,
    @Query() query: ManufacturerCodeDto,
  ): Promise<ItemNameDto[]> {
    return await this.ordersService.itemName(req, query);
  }

  @Get('dropdown/lotNo')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get dropdown for Lot number' })
  @Response(LotNoDTO, 'Lot number data fetched successfully')
  @ApiOkResponse({
    type: LotNoDTO,
    isArray: true,
    description: 'Lot number data fetched successfully',
  })
  async lotNo(
    @Req() req: AuthRequest,
    @Query() query: GetDropDownLotNoDto,
  ): Promise<LotNoDTO[]> {
    return await this.ordersService.lotNo(req, query);
  }

  @Get('dropdown/grade')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get dropdown for Grade' })
  @Response(GradeDto, 'Grade data fetched successfully')
  @ApiOkResponse({
    type: GradeDto,
    isArray: true,
    description: 'Grade data fetched successfully',
  })
  async grade(
    @Req() req: AuthRequest,
    @Query() query: ManufacturerCodeDto,
  ): Promise<GradeDto[]> {
    return await this.ordersService.grade(req, query);
  }

  @Get('dropdown/subGrade')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get dropdown for Sub Grade' })
  @Response(SubGradeDto, 'Sub grade data fetched successfully')
  @ApiOkResponse({
    type: SubGradeDto,
    isArray: true,
    description: 'Sub grade data fetched successfully',
  })
  async subGrade(
    @Req() req: AuthRequest,
    @Query() query: GetDropDownSubGradeDto,
  ): Promise<SubGradeDto[]> {
    return await this.ordersService.subGrade(req, query);
  }

  @Get('dropdown/rate')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @Response(RateDto, 'Rate data fetched successfully')
  @ApiOperation({
    summary:
      'Get Rate details based on manufacturer, item, grade and sub grade',
  })
  @ApiOkResponse({
    description: 'Rate data fetched successfully',
  })
  async getRate(
    @Req() req: AuthRequest,
    @Query() query: GetDropDownRateDto,
  ): Promise<RateDto> {
    return await this.ordersService.getRate(req, query);
  }

  // POST API (add order)
  @Post('create')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add new order' })
  @ApiOkResponse({
    description: 'Order created successfully',
    type: CreateOrderResDto,
  })
  @Response(CreateOrderResDto, 'Order created successfully')
  async createOrder(
    @Req() req: AuthRequest,
    @Body() dto: CreateOrderDto,
  ): Promise<CreateOrderResDto> {
    return await this.ordersService.createOrder(dto, req);
  }

  @Get('excel/export/:manufacturerCode')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Export order list to Excel file in .xlsx format',
  })
  @ApiOkResponse({
    description: 'Order list exported to Excel successfully',
  })
  @ApiParam({
    name: 'manufacturerCode',
    description: 'manufacturerCode code of the dealer ',
    type: String,
  })
  exportExcel(
    @Req() req: AuthRequest,
    @Param('manufacturerCode') manufacturerCode: string,
    @Res() res: ExpressResponse,
  ): Promise<void> {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    return this.ordersService.exportOrderListToExcel(
      req,
      manufacturerCode,
      res,
    );
  }

  @Get('orderConfig/:manufacturerCode')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Order Configuration list by manufacturer code' })
  @ApiParam({
    name: 'manufacturerCode',
    description: 'Manufacturer code',
    example: 'CMPM0001',
    type: String,
  })
  @ApiOkResponse({
    description: 'Order Configuration list fetched successfully',
    type: OrderConfigResDto,
  })
  @Response(OrderConfigResDto, 'Order Configuration list fetched successfully')
  async getOrderConfigData(
    @Param('manufacturerCode') manufacturerCode: string,
  ): Promise<OrderConfigResDto> {
    return await this.ordersService.getOrderConfigData(manufacturerCode);
  }

  @Get(':manufacturerCode/:id')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @Response(EditOrderDataResDto, 'Order data fetched successfully')
  @ApiOkResponse({
    type: EditOrderDataResDto,
    description: 'Order data fetched successfully',
  })
  @ApiOperation({
    summary: 'Get single order data for edit',
  })
  @ApiParam({
    name: 'manufacturerCode',
    description: 'manufacturerCode code of the dealer ',
    type: String,
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the order (order number).',
    type: String,
  })
  async getOrderData(
    @Req() req: AuthRequest,
    @Param('manufacturerCode') manufacturerCode: string,
    @Param('id') id: string,
  ): Promise<EditOrderDataResDto> {
    return await this.ordersService.getOrderData(req, manufacturerCode, id);
  }

  // PATCH API (Edit order)
  @Patch(':manufacturerCode/:id')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update order' })
  @ApiOkResponse({
    description: 'Order updated successfully',
    type: updateOrderResDto,
  })
  @ApiParam({
    name: 'manufacturerCode',
    description: 'ManufacturerCode code of the dealer ',
    type: String,
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the order (order number).',
    type: String,
  })
  @Response(updateOrderResDto, 'Order updated successfully')
  async updateOrder(
    @Req() req: AuthRequest,
    @Param('manufacturerCode') manufacturerCode: string,
    @Param('id') id: string,
    @Body() dto: updateOrderDto,
  ): Promise<updateOrderResDto> {
    return await this.ordersService.updateOrder(req, manufacturerCode, id, dto);
  }
}
