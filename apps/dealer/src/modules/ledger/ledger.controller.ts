import { Controller, Get, HttpCode, HttpStatus, Param } from '@nestjs/common';
import { LedgerService } from './ledger.service';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { UseGuards } from '@nestjs/common';
import { JwtGuard } from '@shareable/auth';
import { GetLedgerBillingPartyListResDto } from './dto/res';
import { Response } from '@shareable/response.interceptor';

@ApiTags('Ledger')
@Controller(':manufacturerCode/ledger')
@UseGuards(JwtGuard)
@ApiBearerAuth()
@ApiParam({
  name: 'manufacturerCode',
  description: 'Manufacturer Code',
  type: String,
  required: true,
})
export class LedgerController {
  constructor(private readonly ledgerService: LedgerService) {}

  @Get('billing-party-dropdown')
  @Response(
    GetLedgerBillingPartyListResDto,
    'Billing Party List fetched successfully',
  )
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get Billing Party List Data',
    description: 'Returns a list of Billing Party Data .',
  })
  @ApiOkResponse({
    description: 'List of Billing Party Data fetched successfully.',
    type: GetLedgerBillingPartyListResDto,
  })
  async getBillingParty(
    @Param('manufacturerCode') manufacturerCode: string,
  ): Promise<GetLedgerBillingPartyListResDto[]> {
    return await this.ledgerService.getBillingParty(manufacturerCode);
  }
}
