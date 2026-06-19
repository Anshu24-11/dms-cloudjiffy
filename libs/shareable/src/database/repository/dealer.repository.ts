import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { DealerEntity } from '../entities';

@Injectable()
export class DealerRepository extends Repository<DealerEntity> {
  constructor(dataSource: DataSource) {
    super(DealerEntity, dataSource.createEntityManager());
  }
}
