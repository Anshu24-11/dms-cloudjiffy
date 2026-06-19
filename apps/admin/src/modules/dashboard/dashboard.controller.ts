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
  UseGuards,
} from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { Response } from '@shareable/response.interceptor';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtGuard } from '@shareable/auth';
import { GetDashboardStatsResDto } from './dto/res/get-dashboard-stats-res.dto';
import { ListLatestSubscriptionReqDto } from './dto/req/list-latest-subscription.req.dto';
import { SendWhatsappReqDto } from './dto/req/send-whatsapp.req.dto';
import { SendEmailReqDto } from './dto/req/send-mail.req.dto';
import { LatestSubscriptionResDto } from './dto/res/get-latest-subscription-res.dto';
import { ExpiringSubscriptionResDto } from './dto/res/expiring-subscription-res.dto';
import { EmptyResDto } from '@shareable/dto';

@ApiTags('Dashboard')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get dashboard statistics',
  })
  @ApiOkResponse({
    type: GetDashboardStatsResDto,
  })
  @Response(GetDashboardStatsResDto, 'Dashboard Stats fetched successfully')
  async getStats() {
    return await this.dashboardService.getDashboardStats();
  }

  @Get('latest-subscriptions')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get latest subscriptions using date filters',
  })
  @ApiOkResponse({
    description: 'Latest subscriptions list',
  })
  @ApiResponse({
    status: 200,
    description: 'Latest subscriptions fetched successfully',
  })
  @Response(
    LatestSubscriptionResDto,
    'Latest subscriptions fetched successfully',
  )
  async getLatestSubscriptions(@Query() query: ListLatestSubscriptionReqDto) {
    return await this.dashboardService.getLatestSubscriptions(query);
  }

  @Get('expiring-subscriptions')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get subscriptions expiring in the next 7 days',
  })
  @ApiOkResponse({
    description: 'List of subscriptions expiring soon',
  })
  @ApiResponse({
    status: 200,
    description: 'Expiring subscriptions fetched successfully',
  })
  @Response(
    ExpiringSubscriptionResDto,
    'Expiring subscriptions fetched successfully',
  )
  async getExpiringSubscriptions() {
    return await this.dashboardService.getExpiringSubscriptions();
  }

  @Patch('subscriptions/:subsCode/verify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Verify subscription using subscription code',
  })
  @ApiResponse({
    status: 200,
    description: 'Subscription verified successfully',
  })
  @Response(EmptyResDto, 'Subscription verified successfully')
  async verifySubscription(@Param('subsCode') subsCode: string) {
    return await this.dashboardService.verifySubscription(subsCode);
  }

  @Post('subscriptions/send-whatsapp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Send WhatsApp message for given subscription codes',
  })
  @ApiResponse({
    status: 200,
    description: 'WhatsApp message trigger acknowledged',
  })
  @Response(EmptyResDto, 'WhatsApp message trigger acknowledged')
  async sendWhatsapp(@Body() body: SendWhatsappReqDto) {
    return await this.dashboardService.sendWhatsapp(body.subsCode);
  }

  @Post('subscriptions/send-mail')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Send Mail for given subscription codes',
  })
  @ApiResponse({
    status: 200,
    description: 'Mail trigger acknowledged',
  })
  @Response(EmptyResDto, 'Mail trigger acknowledged')
  async sendMail(@Body() body: SendEmailReqDto) {
    return await this.dashboardService.sendMail(body.subsCode);
  }
}
