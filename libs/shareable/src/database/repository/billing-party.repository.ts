import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { BillingPartyEntity } from '../entities/billing-party.entity';

@Injectable()
export class BillingPartyRepository extends Repository<BillingPartyEntity> {
  constructor(dataSource: DataSource) {
    super(BillingPartyEntity, dataSource.createEntityManager());
  }
}
