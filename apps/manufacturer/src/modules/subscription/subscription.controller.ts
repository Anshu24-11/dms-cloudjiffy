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
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtGuard } from '@shareable/auth';
import { SubscriptionService } from './subscription.service';
import { AddDealersReqDto, ListSubscriptionReqDto } from './dto/req';
import { Response } from '@shareable/response.interceptor';
import { Response as ExpressResponse } from 'express';
import { AuthRequest } from '@shareable/interface';
import {
  DropdownCreatedByListResDto,
  GetDealersByManufacturerResDto,
  GetSubscriptionDetailsResDto,
  SubscriptionListResDto,
} from './dto/res';
import { EmptyResDto } from '@shareable/dto';

@ApiTags('My Subscription')
@ApiBearerAuth()
@Controller('subscriptions')
@UseGuards(JwtGuard)
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @Get('list-created-by')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List created by for subscription',
    description:
      'Lists created by for the logged-in manufacturer for subscription filter created by dropdown options',
  })
  @ApiOkResponse({
    type: DropdownCreatedByListResDto,
    description: 'List of created by fetched successfully',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Manufacturer not found',
  })
  @Response(
    DropdownCreatedByListResDto,
    'List of createdBy for filter options fetched successfully',
  )
  async dropdownCreatedByList(
    @Req() req: AuthRequest,
  ): Promise<DropdownCreatedByListResDto> {
    return await this.subscriptionService.dropdownCreatedByList(
      String(req?.user?.id),
    );
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'List subscriptions for manufacturer with search, filter and pagination. This API also used in manufacturer panel Dashboard page to show subscription details',
    description:
      'Lists subscriptions for the logged-in manufacturer with search by code/type, filter by createdBy and date range, with pagination',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Manufacturer not found',
  })
  @ApiResponse({
    status: 422,
    description: 'Validation failed - Invalid date format',
  })
  @ApiOkResponse({
    type: SubscriptionListResDto,
    description: 'List of subscriptions fetched successfully',
  })
  async findAll(
    @Req() req: AuthRequest,
    @Query() query: ListSubscriptionReqDto,
  ): Promise<SubscriptionListResDto> {
    return await this.subscriptionService.findAllByManufacturer(
      String(req?.user?.id),
      query,
    );
  }

  @Get('excel/export')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Export subscriptions to Excel',
    description:
      'Exports all subscriptions for the logged-in manufacturer to an Excel file',
  })
  @ApiResponse({
    status: 200,
    description: 'Excel file downloaded successfully',
  })
  async exportSubscriptions(
    @Req() req: AuthRequest,
    @Res() res: ExpressResponse,
  ) {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'content-disposition',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    });
    await this.subscriptionService.exportSubscriptions(
      String(req?.user?.id),
      res,
    );
  }

  // ==================== Detail View APIs ====================

  @Get('dealers-options')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get dealers list by logged in manufacturer',
    description:
      'Returns list of dealer codes and names for a logged in manufacturer. Used for subscription dealer selection.',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiOkResponse({
    type: GetDealersByManufacturerResDto,
    description: 'Dealers fetched successfully',
  })
  @Response(GetDealersByManufacturerResDto, 'Dealers list fetched successfully')
  async getDealersByManufacturer(
    @Req() req: AuthRequest,
  ): Promise<GetDealersByManufacturerResDto> {
    return await this.subscriptionService.getDealersByManufacturerCode(
      String(req?.user?.id),
    );
  }

  @Get(':subscriptionCode')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get subscription details',
    description:
      'Get subscription details with dealer counts (active/inactive)',
  })
  @ApiParam({ name: 'subscriptionCode', description: 'Subscription code' })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Manufacturer not found',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Subscription not found',
  })
  @ApiOkResponse({ description: 'Subscription details fetched successfully' })
  @Response(
    GetSubscriptionDetailsResDto,
    'Subscription details fetched successfully',
  )
  async getSubscriptionDetails(
    @Param('subscriptionCode') subscriptionCode: string,
    @Req() req: AuthRequest,
  ): Promise<GetSubscriptionDetailsResDto> {
    return await this.subscriptionService.getSubscriptionDetails(
      String(req?.user?.id),
      subscriptionCode,
    );
  }

  @Post(':subscriptionCode/dealers')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Add dealers to subscription',
    description: 'Add multiple dealers to subscription (inactive by default)',
  })
  @ApiParam({ name: 'subscriptionCode', description: 'Subscription code' })
  @ApiResponse({ status: 200, description: 'Dealers added successfully' })
  @ApiResponse({ status: 404, description: 'Subscription or dealer not found' })
  @ApiResponse({
    status: 400,
    description:
      'Invalid dealer codes (not in system) / Dealers not associated with this manufacturer',
  })
  @ApiOkResponse({
    type: EmptyResDto,
    description: 'Dealers added to subscription successfully',
  })
  @Response(EmptyResDto, 'Dealers added to subscription successfully')
  async addDealersToSubscription(
    @Param('subscriptionCode') subscriptionCode: string,
    @Body() dto: AddDealersReqDto,
    @Req() req: AuthRequest,
  ) {
    return await this.subscriptionService.addDealersToSubscription(
      String(req?.user?.id),
      subscriptionCode,
      dto,
    );
  }

  @Delete(':subscriptionCode/dealers/:dealerCode')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Remove dealer from subscription',
    description: 'Remove a specific dealer from the subscription',
  })
  @ApiParam({ name: 'subscriptionCode', description: 'Subscription code' })
  @ApiParam({ name: 'dealerCode', description: 'Dealer code to remove' })
  @ApiOkResponse({
    type: EmptyResDto,
    description: 'Dealer removed successfully',
  })
  @ApiResponse({ status: 404, description: 'Subscription or dealer not found' })
  @Response(EmptyResDto, 'Dealer removed successfully')
  async removeDealerFromSubscription(
    @Param('subscriptionCode') subscriptionCode: string,
    @Param('dealerCode') dealerCode: string,
    @Req() req: AuthRequest,
  ) {
    return await this.subscriptionService.removeDealerFromSubscription(
      String(req?.user?.id),
      subscriptionCode,
      dealerCode,
    );
  }

  @Patch(':subscriptionCode/dealers/:dealerCode/toggle-status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Toggle update the dealer status in subscription',
    description:
      'Active or Inactive a dealer within the subscription. Cannot exceed max active dealers limit.',
  })
  @ApiParam({ name: 'subscriptionCode', description: 'Subscription code' })
  @ApiParam({ name: 'dealerCode', description: 'Dealer code to toggle' })
  @ApiOkResponse({
    type: EmptyResDto,
    description: 'Dealer status updated successfully',
  })
  @ApiResponse({
    status: 400,
    description:
      'Max active dealers limit reached. Please inactive some dealers to activate this dealer.',
  })
  @ApiResponse({ status: 404, description: 'Subscription or dealer not found' })
  @Response(EmptyResDto, 'Dealer status updated successfully')
  async toggleDealerStatus(
    @Param('subscriptionCode') subscriptionCode: string,
    @Param('dealerCode') dealerCode: string,
    @Req() req: AuthRequest,
  ) {
    return await this.subscriptionService.toggleDealerStatus(
      String(req?.user?.id),
      subscriptionCode,
      dealerCode,
    );
  }
}
