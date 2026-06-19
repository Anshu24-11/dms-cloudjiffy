import { Module } from '@nestjs/common';
import { BillingPartyController } from './billing-party.controller';
import { BillingPartyService } from './billing-party.service';

@Module({
  controllers: [BillingPartyController],
  providers: [BillingPartyService],
})
export class BillingPartyModule {}
