import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { SubGradeEntity } from '../entities';

@Injectable()
export class SubGradeRepository extends Repository<SubGradeEntity> {
  constructor(dataSource: DataSource) {
    super(SubGradeEntity, dataSource.createEntityManager());
  }
}
