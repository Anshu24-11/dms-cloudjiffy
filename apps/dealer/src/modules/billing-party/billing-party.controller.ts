import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { BillingPartyService } from './billing-party.service';
import {
  AddRequestApprovalResDto,
  CreateBillingPartyResDto,
  GetBillingPartyResDto,
  GetSingleBillingPartyResDto,
  PendingApprovalManufacturerResDto,
} from './dto/res';
import { JwtGuard } from '@shareable/auth';
import { AuthRequest } from '@shareable/interface';
import { Response } from '@shareable/response.interceptor';
import {
  AddRequestApprovalDto,
  CreateBillingPartyDto,
  UpdateBillingPartyDto,
} from './dto/req';
import { EmptyResDto } from '@shareable/dto';
import { Response as ExpressResponse } from 'express';
@ApiTags('Billing Party')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('billing-party')
export class BillingPartyController {
  constructor(private readonly billingPartyService: BillingPartyService) {}

  @Post('request-approval')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Request approval for a billing party' })
  @ApiOkResponse({
    description: 'Approval requested successfully',
    type: AddRequestApprovalResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer not found',
  })
  @ApiResponse({
    status: 422,
    description: 'Validation failed - Invalid request data',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(AddRequestApprovalResDto, 'Approval requested successfully')
  async addRequestApproval(
    @Req() req: AuthRequest,
    @Body() dto: AddRequestApprovalDto,
  ): Promise<AddRequestApprovalResDto> {
    const dealerCode = String(req.user.id);
    return await this.billingPartyService.addRequestApproval(dealerCode, dto);
  }

  @Get('pending-manufacturers/:billingPartyId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Fetch pending approval manufacturers for a billing party',
  })
  @ApiParam({
    name: 'billingPartyId',
    description: 'ID of the billing party',
    type: Number,
  })
  @ApiOkResponse({
    description: 'Manufacturers fetched successfully',
    type: [PendingApprovalManufacturerResDto],
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer not found',
  })
  @ApiResponse({
    status: 422,
    description: 'Validation failed - Invalid request data',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(
    PendingApprovalManufacturerResDto,
    'Manufacturers fetched successfully',
  )
  async findPendingManufacturers(
    @Req() req: AuthRequest,
    @Param('billingPartyId') billingPartyId: number,
  ): Promise<PendingApprovalManufacturerResDto[]> {
    const dealerCode = String(req.user.id);
    return await this.billingPartyService.findPendingApprovalManufacturers(
      dealerCode,
      billingPartyId,
    );
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create Billing Party',
    description:
      'Creates a new billing party for a dealer. The billing party code is auto-generated. Validates dealer existence.',
  })
  @ApiOkResponse({
    type: CreateBillingPartyResDto,
    description: 'Billing party created successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer not found',
  })
  @ApiResponse({
    status: 422,
    description: 'Validation failed - Invalid request data',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(CreateBillingPartyResDto, 'Billing party created successfully')
  async create(
    @Req() req: AuthRequest,
    @Body() dto: CreateBillingPartyDto,
  ): Promise<CreateBillingPartyResDto> {
    const dealerCode = String(req.user.id);
    return await this.billingPartyService.createBillingParty(dealerCode, dto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Fetch all billing parties for the current dealer' })
  @ApiOkResponse({
    description: 'Billing parties fetched successfully',
    type: [GetBillingPartyResDto],
  })
  @Response(GetBillingPartyResDto, 'Billing parties fetched successfully')
  async findAll(@Req() req: AuthRequest): Promise<GetBillingPartyResDto[]> {
    const dealerCode = req.user.id;
    return await this.billingPartyService.findAllUnderDealer(
      String(dealerCode),
    );
  }

  @Get(':billingPartyId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Fetch single billing party by ID' })
  @ApiParam({
    name: 'billingPartyId',
    description: 'ID of the billing party to retrieve',
    type: Number,
  })
  @ApiOkResponse({
    description: 'Billing party fetched successfully',
    type: GetSingleBillingPartyResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Billing party not found',
  })
  @Response(GetSingleBillingPartyResDto, 'Billing party fetched successfully')
  async findOne(
    @Param('billingPartyId') billingPartyId: number,
  ): Promise<GetSingleBillingPartyResDto> {
    return await this.billingPartyService.findById(billingPartyId);
  }

  @Patch(':billingPartyId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update Billing Party details and status' })
  @ApiParam({
    name: 'billingPartyId',
    description: 'ID of the billing party to update',
    type: Number,
  })
  @ApiOkResponse({
    description: 'Billing party updated successfully',
    type: CreateBillingPartyResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer not found',
  })
  @ApiResponse({
    status: 422,
    description: 'Validation failed - Invalid request data',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(CreateBillingPartyResDto, 'Billing party updated successfully')
  async update(
    @Req() req: AuthRequest,
    @Param('billingPartyId') billingPartyId: number,
    @Body() dto: UpdateBillingPartyDto,
  ): Promise<CreateBillingPartyResDto> {
    const dealerCode = String(req.user.id);
    return await this.billingPartyService.updateBillingParty(
      billingPartyId,
      dealerCode,
      dto,
    );
  }

  @Delete(':billingPartyId')
  @HttpCode(HttpStatus.OK)
  @ApiParam({
    name: 'billingPartyId',
    description: 'ID of the billing party to delete',
    type: Number,
  })
  @ApiOperation({ summary: 'Delete a billing party record' })
  @ApiOkResponse({
    description: 'Billing party deleted successfully',
    type: EmptyResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Billing party not found',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  @Response(EmptyResDto, 'Billing party deleted successfully')
  async remove(
    @Req() req: AuthRequest,
    @Param('billingPartyId') billingPartyId: number,
  ) {
    const dealerCode = String(req.user.id);
    return await this.billingPartyService.removeBillingParty(
      billingPartyId,
      dealerCode,
    );
  }

  @Get('excel/export')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Export billing parties to Excel',
    description:
      'Exports all billing parties of the current dealer to an Excel file',
  })
  @ApiResponse({ status: 200, description: 'Excel file downloaded' })
  async exportBillingParties(
    @Req() req: AuthRequest,
    @Res() res: ExpressResponse,
  ) {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    const dealerCode = String(req.user.id);
    await this.billingPartyService.exportToExcel(dealerCode, res);
  }
}
