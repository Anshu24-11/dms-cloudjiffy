import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { BillingPartyRequestApprovalEntity } from '../entities/billing-party-request-approval.entity';

@Injectable()
export class BillingPartyRequestApprovalRepository extends Repository<BillingPartyRequestApprovalEntity> {
  constructor(dataSource: DataSource) {
    super(BillingPartyRequestApprovalEntity, dataSource.createEntityManager());
  }
}
