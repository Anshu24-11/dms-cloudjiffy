import { Module } from '@nestjs/common';
import { SubGradeController } from './sub-grade.controller';
import { SubGradeService } from './sub-grade.service';

@Module({
  controllers: [SubGradeController],
  providers: [SubGradeService],
})
export class SubGradeModule {}
