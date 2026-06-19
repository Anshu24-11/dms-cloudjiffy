import { Module } from '@nestjs/common';
import { PartyController } from './party.controller';
import { PartyService } from './party.service';
import { RepositoryModule } from '@shareable/database/repository.module';

@Module({
  imports: [RepositoryModule],
  controllers: [PartyController],
  providers: [PartyService],
})
export class PartyModule {}
