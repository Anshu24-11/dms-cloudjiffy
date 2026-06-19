import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseFilters,
  UseGuards,
} from '@nestjs/common';
import {
  ApiHeader,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { OutstandingReportService } from './outstanding-report.service';
import { SyncOutstandingReqDto } from './dto/req';
import { SyncOutstandingResDto } from './dto/res';
import { SyncApiKeyGuard } from '@shareable/auth';
import { SyncExceptionFilter } from '@shareable/exception';

@ApiTags('Outstanding Report')
@Controller('outstanding-report')
export class OutstandingReportController {
  constructor(
    private readonly outstandingReportService: OutstandingReportService,
  ) {}

  @Post('sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'CMP_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync outstanding report data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncOutstandingResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Outstanding reports synced successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncOutstanding(
    @Body() dto: SyncOutstandingReqDto,
  ): Promise<SyncOutstandingResDto> {
    return this.outstandingReportService.syncOutstanding(dto);
  }
}
