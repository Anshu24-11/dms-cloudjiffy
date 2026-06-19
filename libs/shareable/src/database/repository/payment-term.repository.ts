import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { PaymentTermEntity } from '../entities';

@Injectable()
export class PaymentTermRepository extends Repository<PaymentTermEntity> {
  constructor(dataSource: DataSource) {
    super(PaymentTermEntity, dataSource.createEntityManager());
  }
}
