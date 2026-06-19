import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
  Patch,
  Param,
  Delete,
  Get,
  Query,
  Res,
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
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { ListSubscriptionReqDto } from './dto/list-subscription-req.dto';
import { Response } from '@shareable/response.interceptor';
import { AuthRequest } from '@shareable/interface';
import { EmptyResDto } from '@shareable/dto';
import { CreateSubscriptionResponseDto } from './dto/create-subscription-response.dto';
import { UpdateSubscriptionResponseDto } from './dto/update-subscription-response.dto';
import { ToggleStatusResponseDto } from './dto/toggle-status-response.dto';
import { BulkDeleteSubscriptionReqDto } from './dto/bulk-delete-subscription-req.dto';
import { GetSubscriptionDetailsResponseDto } from './dto/get-subscription-details-response';
import { GetDealersByManufacturerResDto } from './dto/get-dealers-by-manufacturer-res.dto';
import { GetDealersByManufacturerReqDto } from './dto/get-dealers-by-manufacturer-req.dto';
import { Response as ExpressResponse } from 'express';

import { GetManufacturerListResDto } from './dto/get-manufacturer-list-res.dto';

@ApiTags('Subscriptions')
@ApiBearerAuth()
@Controller('subscriptions')
@UseGuards(JwtGuard)
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @Get('manufacturer-dropdown')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get all manufacturers',
    description:
      'Returns list of manufacturer codes and names. Used for manufacturer selection.',
  })
  @ApiOkResponse({
    type: GetManufacturerListResDto,
    description: 'Manufacturers fetched successfully',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(GetManufacturerListResDto, 'Manufacturers fetched successfully')
  async getManufacturerList(): Promise<GetManufacturerListResDto> {
    return await this.subscriptionService.getManufacturerList();
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List subscriptions with search, filter and pagination',
    description:
      'Lists subscriptions with search by subscription code and manufacturer name, filter by admin code and date range',
  })
  @ApiOkResponse({
    description: 'List of subscriptions fetched successfully',
  })
  @ApiResponse({
    status: 200,
    description: 'List of subscriptions',
  })
  @ApiResponse({
    status: 422,
    description: 'Validation failed - Invalid date format',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  async findAll(@Query() query: ListSubscriptionReqDto) {
    return await this.subscriptionService.findAll(query);
  }

  @Get('dealers-options')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get dealers by manufacturer code',
    description:
      'Returns list of dealer codes and names for a given manufacturer code. Used for subscription dealer selection.',
  })
  @ApiOkResponse({
    type: GetDealersByManufacturerResDto,
    description: 'Dealers fetched successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(GetDealersByManufacturerResDto, 'Dealers fetched successfully')
  async getDealersByManufacturer(
    @Query() query: GetDealersByManufacturerReqDto,
  ): Promise<GetDealersByManufacturerResDto> {
    return await this.subscriptionService.getDealersByManufacturerCode(
      query.manufacturerCode,
    );
  }

  @Get('export')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Export subscriptions to Excel',
    description: 'Exports all subscriptions to an Excel file',
  })
  @ApiResponse({ status: 200, description: 'Excel file downloaded' })
  async exportSubscriptions(@Res() res: ExpressResponse) {
    await this.subscriptionService.exportSubscriptions(res);
  }

  @Get(':subscriptionCode')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get subscription by code',
    description: 'Gets a subscription by its subscription code',
  })
  @ApiParam({ name: 'subscriptionCode', description: 'Subscription code' })
  @ApiOkResponse({
    type: GetSubscriptionDetailsResponseDto,
    description: 'Subscription fetched successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Subscription not found',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(
    GetSubscriptionDetailsResponseDto,
    'Subscription fetched successfully',
  )
  async getSubscription(
    @Param('subscriptionCode') subscriptionCode: string,
  ): Promise<GetSubscriptionDetailsResponseDto> {
    return await this.subscriptionService.findBySubscriptionCode(
      subscriptionCode,
    );
  }

  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create subscription',
    description:
      'Creates a new subscription for a manufacturer. The subscription code is auto-generated. Validates manufacturer existence and ensures invoice number uniqueness.',
  })
  @ApiOkResponse({
    type: CreateSubscriptionResponseDto,
    description: 'Subscription created successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiResponse({
    status: 422,
    description: 'Validation failed - Invalid request data',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(CreateSubscriptionResponseDto, 'Subscription created successfully')
  @Post()
  async createSubscription(
    @Body() dto: CreateSubscriptionDto,
    @Req() req: AuthRequest,
  ): Promise<CreateSubscriptionResponseDto> {
    return await this.subscriptionService.createSubscription(
      dto,
      req.user.name,
    );
  }

  @Patch(':subscriptionCode')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Update subscription',
    description:
      'Updates an existing subscription. Validates manufacturer existence if manufacturer code is being updated.',
  })
  @ApiParam({ name: 'subscriptionCode', description: 'Subscription code' })
  @ApiOkResponse({
    type: UpdateSubscriptionResponseDto,
    description: 'Subscription updated successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Subscription or manufacturer not found',
  })
  @ApiResponse({
    status: 422,
    description: 'Validation failed - Invalid request data',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(UpdateSubscriptionResponseDto, 'Subscription updated successfully')
  async updateSubscription(
    @Param('subscriptionCode') subscriptionCode: string,
    @Body() dto: UpdateSubscriptionDto,
    @Req() req: AuthRequest,
  ): Promise<UpdateSubscriptionResponseDto> {
    return await this.subscriptionService.updateSubscription(
      subscriptionCode,
      dto,
      req.user.name,
    );
  }

  @Patch(':subscriptionCode/toggle-status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Toggle subscription status',
    description:
      'Toggles the active/inactive status of a subscription. If currently active, it becomes inactive and vice versa.',
  })
  @ApiParam({ name: 'subscriptionCode', description: 'Subscription code' })
  @ApiOkResponse({
    type: ToggleStatusResponseDto,
    description: 'Subscription status toggled successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Subscription not found',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(ToggleStatusResponseDto, 'Subscription status toggled successfully')
  async toggleStatus(
    @Param('subscriptionCode') subscriptionCode: string,
    @Req() req: AuthRequest,
  ): Promise<ToggleStatusResponseDto> {
    return await this.subscriptionService.toggleStatus(
      subscriptionCode,
      req.user.name,
    );
  }

  @Delete('delete-bulk')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Delete multiple subscriptions by codes',
    description: 'Deletes multiple subscriptions by their subscription codes',
  })
  @ApiOkResponse({
    type: EmptyResDto,
    description: 'Subscriptions deleted successfully',
  })
  @ApiResponse({
    status: 200,
    description: 'Subscriptions deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'No subscriptions found with provided codes',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(EmptyResDto, 'Selected subscription deleted successfully')
  async bulkRemove(@Body() dto: BulkDeleteSubscriptionReqDto): Promise<void> {
    return await this.subscriptionService.bulkRemove(dto);
  }

  @Delete(':subscriptionCode')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Delete subscription',
    description: 'Deletes a subscription by subscription code',
  })
  @ApiParam({ name: 'subscriptionCode', description: 'Subscription code' })
  @ApiOkResponse({
    type: EmptyResDto,
    description: 'Subscription deleted successfully',
  })
  @ApiResponse({
    status: 200,
    description: 'Subscription deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Subscription not found',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(EmptyResDto, 'Subscription deleted successfully')
  async remove(
    @Param('subscriptionCode') subscriptionCode: string,
  ): Promise<void> {
    return await this.subscriptionService.remove(subscriptionCode);
  }

  @Delete(':subscriptionCode/dealer/:dealerCode')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Delete Dealer',
    description:
      'Deletes a dealer from a subscription if no orders exist for that dealer within the subscription period',
  })
  @ApiParam({
    name: 'subscriptionCode',
    description: 'Subscription code',
    required: true,
  })
  @ApiParam({
    name: 'dealerCode',
    description: 'Dealer code',
    required: true,
  })
  @ApiOkResponse({
    type: EmptyResDto,
    description: 'Dealer deleted successfully',
  })
  @ApiResponse({
    status: 200,
    description: 'Dealer deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Dealer not found',
  })
  @ApiResponse({
    status: 400,
    description:
      'Dealer cannot be deleted because orders exist within subscription period',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @Response(EmptyResDto, 'Dealer successfully removed from subscription')
  async removeDealer(
    @Param('subscriptionCode') subscriptionCode: string,
    @Param('dealerCode') dealerCode: string,
  ): Promise<void> {
    return await this.subscriptionService.removeDealer(
      subscriptionCode,
      dealerCode,
    );
  }
}
