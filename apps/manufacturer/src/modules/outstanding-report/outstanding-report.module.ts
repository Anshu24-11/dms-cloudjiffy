import { Module } from '@nestjs/common';
import { OutstandingReportService } from './outstanding-report.service';

import { SyncThirdPartyService } from '@shareable/modules/sync-third-party/sync-third-party.service';
import { OutstandingReportController } from './outstanding-report.controller';

@Module({
  controllers: [OutstandingReportController],
  providers: [OutstandingReportService, SyncThirdPartyService],
})
export class OutstandingReportModule {}
