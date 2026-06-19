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
import {
  SyncPartyReqDto,
  SyncPartyGroupReqDto,
  SyncPartyMappingReqDto,
} from './dto/req';
import {
  SyncPartyResDto,
  SyncPartyGroupResDto,
  SyncPartyMappingResDto,
} from './dto/res';
import { SyncApiKeyGuard } from '@shareable/auth';
import { SyncExceptionFilter } from '@shareable/exception';
import { PartyService } from './party.service';

@ApiTags('Party')
@Controller('party')
export class PartyController {
  constructor(private readonly partyService: PartyService) {}

  @Post('sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'ADR_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync party data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncPartyResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Parties synced successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncParties(@Body() dto: SyncPartyReqDto): Promise<SyncPartyResDto> {
    return this.partyService.syncParties(dto);
  }

  @Post('group/sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'GRP_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync party group data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncPartyGroupResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Party groups synced successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncPartyGroups(
    @Body() dto: SyncPartyGroupReqDto,
  ): Promise<SyncPartyGroupResDto> {
    return this.partyService.syncPartyGroups(dto);
  }

  @Post('mapping/sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'LED_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync party mapping data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncPartyMappingResDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Party mappings synced successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncPartyMappings(
    @Body() dto: SyncPartyMappingReqDto,
  ): Promise<SyncPartyMappingResDto> {
    return this.partyService.syncPartyMappings(dto);
  }
}
