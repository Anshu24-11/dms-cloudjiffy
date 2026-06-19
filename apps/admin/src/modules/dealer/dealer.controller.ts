import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
  Req,
  UseGuards,
  Param,
  Res,
  Patch,
  Delete,
} from '@nestjs/common';
import { DealerService } from './dealer.service';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Response as ExpressResponse } from 'express';
import { AuthRequest } from '@shareable/interface';
import {
  CreateDealerResDto,
  GetDealerDetailsResDto,
  GetDealerResDto,
  ManageManufacturerResDto,
  UpdateDealerResDto,
  UpdateDealerStatusResDto,
  GetBillingPartyResDto,
} from './dto/res';
import {
  BulkDeleteReqDto,
  CreateDealerReqDto,
  ListDealerReqDto,
  ListManufacturerReqDto,
  ManageManufacturerReqDto,
  ToggleStatusReqDto,
  UpdateDealerReqDto,
} from './dto/req';
import { Response } from '@shareable/response.interceptor';
import { JwtGuard } from '@shareable/auth';
import { EmptyResDto } from '@shareable/dto';

@ApiTags('Dealer Management')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('dealer')
export class DealerController {
  constructor(private readonly dealerService: DealerService) {}

  @Post('add')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add dealer' })
  @ApiOkResponse({
    type: CreateDealerResDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Dealer created successfully',
  })
  @ApiResponse({
    status: 409,
    description: 'Dealer with email/GST already exists',
  })
  @Response(CreateDealerResDto, 'Dealer created successfully')
  async create(
    @Body() dto: CreateDealerReqDto,
    @Req() req: AuthRequest,
  ): Promise<CreateDealerResDto> {
    return await this.dealerService.addDealer(dto, req?.user?.name);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List Dealer with search, filter and pagination',
  })
  @ApiOkResponse({
    type: [GetDealerResDto],
  })
  @ApiResponse({ status: 200, description: 'List of dealers' })
  async findAll(@Query() query: ListDealerReqDto) {
    return await this.dealerService.findAll(query);
  }

  @Get(':code')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get Dealer by code',
  })
  @ApiOkResponse({
    type: GetDealerResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Dealer fetched successfully',
  })
  @ApiResponse({ status: 404, description: 'Dealer not found' })
  @Response(GetDealerResDto, 'Dealer fetched successfully')
  async findOne(@Param('code') code: string): Promise<GetDealerResDto> {
    return await this.dealerService.findOne(code);
  }

  @Get('excel/export')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Export dealer list Excel sheet' })
  @ApiResponse({ status: 200, description: 'Excel file downloaded' })
  async exportToExcel(@Res() res: ExpressResponse) {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    return await this.dealerService.exportToExcel(res);
  }

  @Patch('/update-status/:code')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Active/InActive dealer' })
  @ApiParam({ name: 'code', description: 'Dealer code' })
  @ApiOkResponse({
    type: UpdateDealerStatusResDto,
  })
  @ApiResponse({ status: 200, description: 'Status updated successfully' })
  @ApiResponse({ status: 404, description: 'Dealer not found' })
  @Response(UpdateDealerStatusResDto, 'Dealer status updated successfully')
  async toggleStatus(
    @Param('code') code: string,
    @Body() dto: ToggleStatusReqDto,
  ): Promise<UpdateDealerStatusResDto> {
    return await this.dealerService.toggleStatus(code, dto);
  }

  @Patch(':code')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Edit dealer' })
  @ApiParam({ name: 'code', description: 'Dealer code' })
  @ApiOkResponse({
    type: UpdateDealerResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Dealer updated successfully',
  })
  @ApiResponse({ status: 404, description: 'Dealer not found' })
  @ApiResponse({
    status: 409,
    description: 'Dealer with email/GST already exists',
  })
  @Response(UpdateDealerResDto, 'Dealer updated successfully')
  async update(
    @Param('code') code: string,
    @Body() dto: UpdateDealerReqDto,
  ): Promise<UpdateDealerResDto> {
    return await this.dealerService.update(code, dto);
  }

  @Delete('delete-bulk')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete multiple dealers by codes' })
  @ApiOkResponse({
    type: EmptyResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Dealers deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'No dealers found with provided codes',
  })
  @Response(EmptyResDto, 'Selected dealer deleted successfully')
  async bulkRemove(@Body() dto: BulkDeleteReqDto) {
    return await this.dealerService.bulkRemove(dto);
  }

  @Delete(':code')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete single dealer' })
  @ApiParam({ name: 'code', description: 'Dealer code' })
  @ApiOkResponse({
    type: EmptyResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Dealer deleted successfully',
  })
  @ApiResponse({ status: 404, description: 'Dealer not found' })
  @Response(EmptyResDto, 'Dealer deleted successfully')
  async remove(@Param('code') code: string) {
    return await this.dealerService.remove(code);
  }

  // ========== Detail View APIs ==========

  @Get(':dealerCode/details')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Dealer details with manufacturer and billing party count',
  })
  @ApiOkResponse({
    type: GetDealerDetailsResDto,
  })
  @ApiParam({
    name: 'dealerCode',
    description: 'Dealer code',
    type: String,
  })
  @ApiResponse({
    status: 200,
    description: 'Dealer details retrieved successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer not found',
  })
  @Response(GetDealerDetailsResDto, 'Dealer details retrieved successfully')
  async getDealerDetails(
    @Param('dealerCode') dealerCode: string,
  ): Promise<GetDealerDetailsResDto> {
    return await this.dealerService.getDealerDetails(dealerCode);
  }

  @Get(':dealerCode/manufacturers/list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Manufacturer list for manage manufacturer' })
  @ApiParam({
    name: 'dealerCode',
    description: 'Dealer code',
    type: String,
  })
  @ApiOkResponse({
    type: ManageManufacturerResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'List of accessible and unaccessed manufacturers for a dealer',
    type: ManageManufacturerResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer not found',
  })
  @Response(ManageManufacturerResDto, 'Manufacturer list fetched successfully')
  async getManufacturerList(
    @Param('dealerCode') dealerCode: string,
  ): Promise<ManageManufacturerResDto> {
    return await this.dealerService.getManufacturerListForSelection(dealerCode);
  }

  @Patch(':dealerCode/manage-manufacturers')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Manage manufacturer for particular dealer' })
  @ApiParam({
    name: 'dealerCode',
    description: 'Dealer code',
    type: String,
  })
  @ApiResponse({
    status: 200,
    description: 'Manufacturers assigned to dealer successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer or manufacturer not found',
  })
  @ApiOkResponse({
    type: EmptyResDto,
  })
  @Response(EmptyResDto, 'Manufacturers assigned to dealer successfully')
  async manageManufacturers(
    @Param('dealerCode') dealerCode: string,
    @Body() manageDto: ManageManufacturerReqDto,
  ) {
    return await this.dealerService.updateManufacturerAssociations(
      dealerCode,
      manageDto,
    );
  }

  @Get(':dealerCode/manufacturers')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List manufacturers assigned to a dealer',
  })
  @ApiParam({
    name: 'dealerCode',
    description: 'Dealer code',
    type: String,
  })
  @ApiResponse({
    status: 200,
    description: 'List of manufacturers assigned to this dealer',
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer not found',
  })
  async listManufacturersForDealer(
    @Param('dealerCode') dealerCode: string,
    @Query() query: ListManufacturerReqDto,
  ) {
    return await this.dealerService.listDealerManufacturers(dealerCode, query);
  }

  @Get(':dealerCode/billing-parties')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List billing parties with approval status for dealer',
  })
  @ApiParam({
    name: 'dealerCode',
    description: 'Dealer code',
    type: String,
  })
  @ApiResponse({
    status: 200,
    description: 'Billing parties fetched successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer not found',
  })
  @Response(GetBillingPartyResDto, 'Billing parties fetched successfully')
  async listBillingParties(@Param('dealerCode') dealerCode: string) {
    return await this.dealerService.listBillingParties(dealerCode);
  }
}
