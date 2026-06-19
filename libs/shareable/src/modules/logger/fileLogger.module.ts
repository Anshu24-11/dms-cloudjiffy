import { Module } from '@nestjs/common';
import { FileLogger } from './fileLogger';

@Module({
  providers: [FileLogger],
  exports: [FileLogger],
})
export class LoggerModule {}
