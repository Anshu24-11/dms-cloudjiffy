import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { SubscriptionDealerEntity } from '../entities';

@Injectable()
export class SubscriptionDealerRepository extends Repository<SubscriptionDealerEntity> {
  constructor(dataSource: DataSource) {
    super(SubscriptionDealerEntity, dataSource.createEntityManager());
  }
}
