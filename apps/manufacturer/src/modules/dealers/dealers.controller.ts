import {
  Controller,
  Get,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Body,
  Query,
  Res,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';
import { DealersService } from './dealers.service';
import { JwtGuard } from '@shareable/auth';
import {
  CreateDealerResDto,
  FetchPartyDetailsResDto,
  GetDealerDetailsResDto,
  GetDealersResponseDto,
  UpdateBillingPartyStatusResDto,
  UpdateDealerStatusResDto,
} from './dto/res';
import { Response } from '@shareable/response.interceptor';
import {
  DealerPermissionResDto,
  UpdateDealerPermissionResDto,
} from './dto/res';
import { UpdateDealerPermissionReqDto } from './dto/req';
import {
  CreateDealerReqDto,
  GetDealersRequestDto,
  UpdateBillingPartyStatusReqDto,
  UpdateDealerStatusReqDto,
} from './dto/req';
import { AuthRequest } from '@shareable/interface';
import { Response as ExpressResponse } from 'express';
import { DealerStatusEnum } from '@shareable/enum';

@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('dealers')
export class DealersController {
  constructor(private readonly dealersService: DealersService) {}

  @Post('add')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add a new dealer' })
  @ApiOkResponse({
    type: CreateDealerResDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Dealer created successfully',
  })
  @ApiResponse({
    status: 409,
    description: 'Dealer with email/GST/Mobile/Name already exists',
  })
  @Response(CreateDealerResDto, 'Dealer created successfully')
  async create(
    @Body() dto: CreateDealerReqDto,
    @Req() req: AuthRequest,
  ): Promise<CreateDealerResDto> {
    return await this.dealersService.create(dto, req?.user?.id.toString());
  }

  // @Get('created-by-dropdown')
  // @HttpCode(HttpStatus.OK)
  // @ApiOperation({ summary: 'Get list of unique creator names for filtering' })
  // @ApiOkResponse({ type: GetCreatedByListResDto })
  // @ApiResponse({
  //   status: 404,
  //   description: 'Creator list not found',
  // })
  // @Response(GetCreatedByListResDto, 'Creator list fetched successfully')
  // async getCreatedByList(
  //   @Req() req: AuthRequest,
  // ): Promise<GetCreatedByListResDto> {
  //   return this.dealersService.getCreatedByList(req?.user?.id.toString());
  // }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get paginated list of dealer requests' })
  @ApiOkResponse({ type: GetDealersResponseDto })
  @ApiResponse({
    status: 404,
    description: 'Dealers list not found',
  })
  async getDealerRequests(
    @Req() req: AuthRequest,
    @Query() dto: GetDealersRequestDto,
  ): Promise<GetDealersResponseDto> {
    return this.dealersService.getDealerRequests(req?.user?.id.toString(), dto);
  }

  @Patch(':id/status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Update dealer request status (Approve/Reject/Blacklisted)',
  })
  @ApiParam({ name: 'id', description: 'Dealer Request ID', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Dealer status updated successfully',
    type: UpdateDealerStatusResDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid status or missing rejection reason',
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer request not found',
  })
  async updateStatus(
    @Param('id') id: number,
    @Body() dto: UpdateDealerStatusReqDto,
    @Req() req: AuthRequest,
  ) {
    const result = await this.dealersService.updateDealerStatus(
      dto,
      String(req.user.id),
      id,
    );

    let message: string = '';

    switch (dto.status) {
      case DealerStatusEnum.APPROVED:
        if (result.confirmationRequired) {
          message = `Are you sure you want to Approve Dealer?`;
        } else {
          message = `Dealer status updated successfully`;
        }
        break;

      case DealerStatusEnum.REJECTED:
        if (
          result.confirmationRequired &&
          result.subscriptionCodes?.length === 0
        ) {
          message = `Are you sure you want to Reject Dealer?`;
        } else if (
          result.confirmationRequired && result?.subscriptionCodes?.length
            ? result.subscriptionCodes.length
            : 0 > 0
        ) {
          message = `This dealer is associated with ${result.subscriptionCodes?.join(', ')} subscription(s). Are you sure you want to reject this dealer?`;
        } else {
          message = `Dealer status updated successfully`;
        }
        break;

      case DealerStatusEnum.BLACKLISTED:
        if (
          result.confirmationRequired &&
          result.subscriptionCodes?.length === 0
        ) {
          message = `Are you sure you want to Blacklist Dealer?`;
        } else if (
          result.confirmationRequired && result?.subscriptionCodes?.length
            ? result.subscriptionCodes.length
            : 0 > 0
        ) {
          message = `This dealer is associated with ${result.subscriptionCodes?.join(', ')} subscription(s). Are you sure you want to blacklist this dealer?`;
        } else {
          message = `Dealer status updated successfully`;
        }

        break;

      default:
        message = 'Dealer status updated successfully';
    }

    return {
      isError: false,
      message,
      data: result,
    };
  }
  @Get(':dealerCode')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get dealer details along with billing parties' })
  @ApiResponse({
    status: 200,
    description: 'Dealer details fetched successfully',
    type: GetDealerDetailsResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer not found',
  })
  @Response(GetDealerDetailsResDto, 'Dealer details fetched successfully')
  async getDealerDetails(
    @Param('dealerCode') dealerCode: string,
    @Req() req: AuthRequest,
  ): Promise<GetDealerDetailsResDto> {
    return this.dealersService.getDealerDetails(
      req?.user?.id.toString(),
      dealerCode,
    );
  }

  @Patch(':requestId/billing-party/status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update billing party request status' })
  @ApiParam({
    name: 'requestId',
    description: 'Requested ID',
    type: Number,
  })
  @ApiResponse({
    status: 200,
    description: 'Billing party status updated successfully',
    type: UpdateBillingPartyStatusResDto,
  })
  @Response(
    UpdateBillingPartyStatusResDto,
    'Billing party status updated successfully',
  )
  async updateBillingPartyStatus(
    @Body() dto: UpdateBillingPartyStatusReqDto,
    @Req() req: AuthRequest,
    @Param('requestId') requestId: number,
  ): Promise<UpdateBillingPartyStatusResDto> {
    return this.dealersService.updateBillingPartyStatus(
      dto,
      String(req.user.id),
      requestId,
    );
  }

  @Get(':dealerCode/delivery-address')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Fetch dealer delivery address details' })
  @ApiParam({ name: 'dealerCode', description: 'Dealer Code', type: 'string' })
  @ApiOkResponse({
    type: FetchPartyDetailsResDto,
    isArray: true,
    description: 'Delivery address details fetched successfully',
  })
  @Response(
    FetchPartyDetailsResDto,
    'Delivery address details fetched successfully',
  )
  async fetchDeliveryAddressDetails(
    @Param('dealerCode') dealerCode: string,
    @Req() req: AuthRequest,
  ): Promise<FetchPartyDetailsResDto[]> {
    const manufacturerCode = String(req.user.id);
    return this.dealersService.fetchDeliveryAddressDetails(
      manufacturerCode,
      dealerCode,
    );
  }

  @Get('permissions/:dealerCode')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Fetch permissions of a dealer based on their active subscription',
  })
  @ApiResponse({
    status: 200,
    description: 'Dealer permissions fetched successfully',
    type: DealerPermissionResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer or active subscription not found',
  })
  @Response(DealerPermissionResDto, 'Dealer permissions fetched successfully')
  async getDealerPermissions(
    @Param('dealerCode') dealerCode: string,
    @Req() req: AuthRequest,
  ): Promise<DealerPermissionResDto> {
    const manufacturerCode = req.user.id.toString();
    return this.dealersService.getDealerPermissions(
      dealerCode,
      manufacturerCode,
    );
  }

  @Post('permissions/:dealerCode')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Update or create permissions for a dealer',
  })
  @ApiResponse({
    status: 200,
    description: 'Dealer permissions updated successfully',
    type: UpdateDealerPermissionResDto,
  })
  @ApiResponse({ status: 404, description: 'Dealer not found' })
  @Response(
    UpdateDealerPermissionResDto,
    'Dealer permissions updated successfully',
  )
  async updateDealerPermissions(
    @Param('dealerCode') dealerCode: string,
    @Body() body: UpdateDealerPermissionReqDto,
    @Req() req: AuthRequest,
  ): Promise<UpdateDealerPermissionResDto> {
    const manufacturerCode = req.user.id.toString();
    return this.dealersService.updateDealerPermissions(
      dealerCode,
      manufacturerCode,
      body,
    );
  }

  @Get('excel/export')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Export dealers list to Excel' })
  @ApiResponse({ status: 200, description: 'Excel file' })
  async exportDealers(@Req() req: AuthRequest, @Res() res: ExpressResponse) {
    res.set({
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    return await this.dealersService.exportDealers(String(req.user.id), res);
  }
}
