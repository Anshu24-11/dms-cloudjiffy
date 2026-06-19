import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  Res,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
  Put,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
  ApiOkResponse,
} from '@nestjs/swagger';
import { Response as ExpressResponse } from 'express';
import { ManufacturerService } from './manufacturer.service';
import {
  CreateManufacturerReqDto,
  UpdateManufacturerReqDto,
  ListManufacturerReqDto,
  ToggleStatusReqDto,
  BulkDeleteReqDto,
  ListDealerReqDto,
  UpsertOrderConfigReqDto,
  ManageDealerReqDto,
} from './dto/req';
import {
  CreateManufacturerResDto,
  GetManufacturerDetailsResDto,
  GetManufacturerResDto,
  UpdateManufacturerResDto,
  UpdateStatusResDto,
  GetOrderConfigResDto,
  ManageDealerResDto,
} from './dto/res';
import { JwtGuard } from '@shareable/auth';
import { Response } from '@shareable/response.interceptor';
import { EmptyResDto } from '@shareable/dto';
import { AuthRequest } from '@shareable/interface';

@ApiTags('Manufacturer Management')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('manufacturer')
export class ManufacturerController {
  constructor(private readonly manufacturerService: ManufacturerService) {}

  // Post Method
  @Post('add')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add manufacturer' })
  @ApiOkResponse({
    type: CreateManufacturerResDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Manufacturer created successfully',
  })
  @ApiResponse({
    status: 409,
    description: 'Manufacturer with email/GST already exists',
  })
  // @Response('Manufacturer created successfully')
  @Response(CreateManufacturerResDto, 'Manufacturer created successfully')
  async create(
    @Body() dto: CreateManufacturerReqDto,
    @Req() req: AuthRequest,
  ): Promise<CreateManufacturerResDto> {
    return await this.manufacturerService.create(dto, req?.user?.name);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List manufacturers with search, filter and pagination',
  })
  @ApiOkResponse({
    type: [GetManufacturerResDto],
  })
  @ApiResponse({ status: 200, description: 'List of manufacturers' })
  async findAll(@Query() query: ListManufacturerReqDto) {
    return await this.manufacturerService.findAll(query);
  }

  @Get(':manufacturerCode/order-config')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get order configuration by manufacturer code',
  })
  @ApiOkResponse({
    type: GetOrderConfigResDto,
  })
  @ApiResponse({ status: 404, description: 'Order configuration not found' })
  @Response(GetOrderConfigResDto, 'Order configuration fetched successfully')
  async getOrderConfig(
    @Param('manufacturerCode') manufacturerCode: string,
  ): Promise<GetOrderConfigResDto> {
    return await this.manufacturerService.getOrderConfig(manufacturerCode);
  }

  @Put('order-config')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Create or update order configuration',
  })
  @ApiOkResponse({
    description: 'Order configuration upserted successfully',
  })
  @ApiResponse({ status: 404, description: 'Manufacturer not found' })
  @Response(GetOrderConfigResDto, 'Order configuration upserted successfully')
  async upsertOrderConfig(
    @Body() body: UpsertOrderConfigReqDto,
    @Req() req: AuthRequest,
  ): Promise<GetOrderConfigResDto> {
    return await this.manufacturerService.upsertOrderConfig(
      body,
      req?.user?.name,
    );
  }

  @Get(':code')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get manufacturer by code',
  })
  @ApiOkResponse({
    type: GetManufacturerResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Manufacturer fetched successfully',
  })
  @ApiResponse({ status: 404, description: 'Manufacturer not found' })
  @Response(GetManufacturerResDto, 'Manufacturer fetched successfully')
  async findOne(@Param('code') code: string): Promise<GetManufacturerResDto> {
    return await this.manufacturerService.findOne(code);
  }

  @Get('excel/export')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Export manufacturer list Excel sheet' })
  @ApiResponse({ status: 200, description: 'Excel file downloaded' })
  async exportToExcel(@Res() res: ExpressResponse) {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    return await this.manufacturerService.exportToExcel(res);
  }

  @Patch('/update-status/:code')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Active/InActive manufacturer' })
  @ApiParam({ name: 'code', description: 'Manufacturer code' })
  @ApiOkResponse({
    type: UpdateStatusResDto,
  })
  @ApiResponse({ status: 200, description: 'Status updated successfully' })
  @ApiResponse({ status: 404, description: 'Manufacturer not found' })
  @Response(UpdateStatusResDto, 'Manufacturer status updated successfully')
  async toggleStatus(
    @Param('code') code: string,
    @Body() dto: ToggleStatusReqDto,
  ): Promise<UpdateStatusResDto> {
    return await this.manufacturerService.toggleStatus(code, dto);
  }

  @Patch(':code')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Edit manufacturer' })
  @ApiParam({ name: 'code', description: 'Manufacturer code' })
  @ApiOkResponse({
    type: UpdateManufacturerResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Manufacturer updated successfully',
  })
  @ApiResponse({ status: 404, description: 'Manufacturer not found' })
  @ApiResponse({
    status: 409,
    description: 'Manufacturer with email/GST already exists',
  })
  @Response(UpdateManufacturerResDto, 'Manufacturer updated successfully')
  async update(
    @Param('code') code: string,
    @Body() dto: UpdateManufacturerReqDto,
  ): Promise<UpdateManufacturerResDto> {
    return await this.manufacturerService.update(code, dto);
  }

  @Delete('delete-bulk')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete multiple manufacturers by codes' })
  @ApiOkResponse({
    type: EmptyResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Manufacturers deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'No manufacturers found with provided codes',
  })
  @Response(EmptyResDto, 'Selected manufacturer deleted successfully')
  async bulkRemove(@Body() dto: BulkDeleteReqDto) {
    return await this.manufacturerService.bulkRemove(dto);
  }

  @Delete(':code')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete single manufacturer' })
  @ApiParam({ name: 'code', description: 'Manufacturer code' })
  @ApiOkResponse({
    type: EmptyResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Manufacturer deleted successfully',
  })
  @ApiResponse({ status: 404, description: 'Manufacturer not found' })
  @Response(EmptyResDto, 'Manufacturer deleted successfully')
  async remove(@Param('code') code: string) {
    return await this.manufacturerService.remove(code);
  }

  @Get('details/:code')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Manufacturer details with subscription and dealer count',
  })
  @ApiParam({ name: 'code', description: 'Manufacturer code' })
  @ApiOkResponse({
    type: GetManufacturerDetailsResDto,
  })
  @ApiResponse({ status: 200, description: 'Manufacturer details with counts' })
  @ApiResponse({ status: 404, description: 'Manufacturer not found' })
  @Response(
    GetManufacturerDetailsResDto,
    'Manufacturer details fetched successfully',
  )
  async getDetails(
    @Param('code') code: string,
  ): Promise<GetManufacturerDetailsResDto> {
    return await this.manufacturerService.getManufacturerDetails(code);
  }

  @Delete('details/:code/delete-subscription/:subCode')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Delete single subscription for particular manufacturer',
  })
  @ApiParam({ name: 'code', description: 'Manufacturer code' })
  @ApiParam({ name: 'subCode', description: 'Subscription code' })
  @ApiResponse({
    status: 200,
    description: 'Subscription deleted successfully',
  })
  @ApiOkResponse({
    type: EmptyResDto,
  })
  @ApiResponse({ status: 404, description: 'Subscription not found' })
  @Response(EmptyResDto, 'Subscription deleted successfully')
  async removeSubscription(
    @Param('code') code: string,
    @Param('subCode') subCode: string,
  ) {
    return await this.manufacturerService.removeSubscription(code, subCode);
  }

  @Get('details/dealer/:code')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List dealers with search, filter and pagination' })
  @ApiParam({ name: 'code', description: 'Manufacturer code' })
  @ApiResponse({ status: 200, description: 'List of dealers' })
  @ApiResponse({ status: 404, description: 'Manufacturer not found' })
  async listDealers(
    @Param('code') code: string,
    @Query() query: ListDealerReqDto,
  ) {
    return await this.manufacturerService.listDealers(code, query);
  }

  @Get(':manufacturerCode/dealers/list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Dealer list for manage manufacturer' })
  @ApiParam({
    name: 'manufacturerCode',
    description: 'Manufacturer Code',
    type: String,
    required: true,
  })
  @ApiOkResponse({
    description: 'List of accessible and unaccessed dealers for a manufacturer',
    type: ManageDealerResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @Response(ManageDealerResDto, 'Dealers list fetched successfully')
  getDealerListForSelection(
    @Param('manufacturerCode') manufacturerCode: string,
  ): Promise<ManageDealerResDto> {
    return this.manufacturerService.getDealerListForSelection(manufacturerCode);
  }

  @Patch(':manufacturerCode/manage-dealer')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Manage dealer for particular manufacturer' })
  @ApiParam({
    name: 'manufacturerCode',
    description: 'Manufacturer Code',
    required: true,
    type: String,
  })
  @ApiOkResponse({
    type: EmptyResDto,
    description: 'Dealers assigned to manufacturer successfully',
  })
  @ApiResponse({ status: 404, description: 'Manufacturer not found' })
  @Response(EmptyResDto, 'Dealers assigned to manufacturer successfully')
  async manageDealer(
    @Param('manufacturerCode') manufacturerCode: string,
    @Body() dto: ManageDealerReqDto,
  ) {
    await this.manufacturerService.manageDealer(manufacturerCode, dto);
  }
}
