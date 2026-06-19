import { Module } from '@nestjs/common';
import { LedMasterController } from './led-master.controller';
import { LedMasterService } from './led-master.service';

@Module({
  controllers: [LedMasterController],
  providers: [LedMasterService],
})
export class LedMasterModule {}
