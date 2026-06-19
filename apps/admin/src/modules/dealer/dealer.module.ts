import { Module } from '@nestjs/common';
import { DealerController } from './dealer.controller';
import { DealerService } from './dealer.service';
import { EmailModule } from '@shareable/modules/email';

@Module({
  imports: [EmailModule],
  controllers: [DealerController],
  providers: [DealerService],
})
export class DealerModule {}
