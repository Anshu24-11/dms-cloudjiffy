import { Module } from '@nestjs/common';
import { FilterListsController } from './filter-lists.controller';
import { FilterListsService } from './filter-lists.service';

@Module({
  controllers: [FilterListsController],
  providers: [FilterListsService],
})
export class FilterListsModule {}
