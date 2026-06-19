import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { JwtGuard } from '@shareable/auth';
import { AuthRequest } from '@shareable/interface';
import { Response } from '@shareable/response.interceptor';
import { DashboardStatsResDto } from './dto/res';

@ApiTags('Manufacturer Dashboard')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Get aggregated dashboard stats: pending orders, complaints, dealer status, and server sync status',
  })
  @ApiResponse({
    status: 200,
    description: 'Dashboard stats fetched successfully',
    type: DashboardStatsResDto,
  })
  @ApiResponse({ status: 404, description: 'Manufacturer not found' })
  @Response(DashboardStatsResDto, 'Dashboard stats fetched successfully')
  async getDashboardStats(
    @Req() req: AuthRequest,
  ): Promise<DashboardStatsResDto> {
    const { id: manufacturerCode } = req.user;
    return this.dashboardService.getDashboardStats(String(manufacturerCode));
  }
}
