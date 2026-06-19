import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { OutstandingEntity } from '../entities';

@Injectable()
export class OutstandingRepository extends Repository<OutstandingEntity> {
  constructor(dataSource: DataSource) {
    super(OutstandingEntity, dataSource.createEntityManager());
  }
}
