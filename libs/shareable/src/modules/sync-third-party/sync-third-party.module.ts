import { Global, Module } from '@nestjs/common';
import { SyncThirdPartyService } from './sync-third-party.service';

@Global()
@Module({
  providers: [SyncThirdPartyService],
  exports: [SyncThirdPartyService],
})
export class SyncThirdPartyModule {}
