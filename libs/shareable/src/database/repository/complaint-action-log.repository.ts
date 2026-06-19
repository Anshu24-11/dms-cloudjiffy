import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { ComplaintActionLogEntity } from '../entities';

@Injectable()
export class ComplaintActionLogRepository extends Repository<ComplaintActionLogEntity> {
  constructor(dataSource: DataSource) {
    super(ComplaintActionLogEntity, dataSource.createEntityManager());
  }
}
