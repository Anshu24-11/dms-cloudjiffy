import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { AccountLedgerEntity } from '../entities';

@Injectable()
export class AccountLedgerRepository extends Repository<AccountLedgerEntity> {
  constructor(dataSource: DataSource) {
    super(AccountLedgerEntity, dataSource.createEntityManager());
  }
}
