import { Module } from '@nestjs/common';
import { OutstandingReportService } from './outstanding-report.service';
import { OutstandingReportController } from './outstanding-report.controller';

@Module({
  controllers: [OutstandingReportController],
  providers: [OutstandingReportService],
})
export class OutstandingReportModule {}
