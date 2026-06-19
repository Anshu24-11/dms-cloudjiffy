import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { FilterListsService } from './filter-lists.service';
import { FilterListResponseDto } from './dto/filter-lists.dto';

import { Response } from '@shareable/response.interceptor';
import { JwtGuard } from '@shareable/auth';

@ApiTags('Admin Name Filter List')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('admin-filter-list')
export class FilterListsController {
  constructor(private readonly filterListsService: FilterListsService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get admin list for filter' })
  @ApiOkResponse({
    type: FilterListResponseDto,
  })
  @ApiResponse({
    status: 200,
    description:
      'Return created manufacturers, subscriptions, and dealers admin name list for filters',
    type: FilterListResponseDto,
  })
  @Response(FilterListResponseDto, 'Admin name list fetched successfully')
  async getFilterLists(): Promise<FilterListResponseDto> {
    return this.filterListsService.getFilterLists();
  }
}
