import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { SubscriptionEntity } from '../entities';

@Injectable()
export class SubscriptionRepository extends Repository<SubscriptionEntity> {
  constructor(dataSource: DataSource) {
    super(SubscriptionEntity, dataSource.createEntityManager());
  }
}
