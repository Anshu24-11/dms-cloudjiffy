import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { JwtGuard } from '@shareable/auth';
import { AuthRequest } from '@shareable/interface';
import { GetDealerDashboardReqDto } from './dto/req';
import { GetDealerDashboardResDto } from './dto/res';
import { Response } from '@shareable/response.interceptor';

@UseGuards(JwtGuard)
@ApiBearerAuth()
@ApiTags('Dealer Dashboard')
@ApiParam({
  name: 'manufacturerCode',
  description: 'Manufacturer code of the dealer',
  example: 'CMPM0001',
  type: String,
})
@Controller('/:manufacturerCode/dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get dealer dashboard data',
  })
  @ApiOkResponse({
    type: GetDealerDashboardResDto,
    description: 'Dealer Dashboard data fetched successfully',
  })
  @Response(
    GetDealerDashboardResDto,
    'Dealer Dashboard data fetched successfully',
  )
  async getDealerDashboardData(
    @Req() req: AuthRequest,
    @Param('manufacturerCode') manufacturerCode: string,
    @Query() dto: GetDealerDashboardReqDto,
  ): Promise<GetDealerDashboardResDto> {
    return await this.dashboardService.getDashboardData(
      req,
      manufacturerCode,
      dto,
    );
  }
}
