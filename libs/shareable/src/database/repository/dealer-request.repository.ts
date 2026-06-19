import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { DealerRequestEntity } from '../entities';

@Injectable()
export class DealerRequestRepository extends Repository<DealerRequestEntity> {
  constructor(dataSource: DataSource) {
    super(DealerRequestEntity, dataSource.createEntityManager());
  }
}
