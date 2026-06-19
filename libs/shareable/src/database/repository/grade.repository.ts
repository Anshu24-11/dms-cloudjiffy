import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { GradeEntity } from '../entities';

@Injectable()
export class GradeRepository extends Repository<GradeEntity> {
  constructor(dataSource: DataSource) {
    super(GradeEntity, dataSource.createEntityManager());
  }
}
