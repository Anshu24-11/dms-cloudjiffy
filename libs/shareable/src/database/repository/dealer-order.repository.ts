import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { DealerOrderEntity } from '../entities';

@Injectable()
export class DealerOrderRepository extends Repository<DealerOrderEntity> {
  constructor(dataSource: DataSource) {
    super(DealerOrderEntity, dataSource.createEntityManager());
  }
}
