import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { DeliveryOrderEntity } from '../entities';

@Injectable()
export class DeliveryOrderRepository extends Repository<DeliveryOrderEntity> {
  constructor(dataSource: DataSource) {
    super(DeliveryOrderEntity, dataSource.createEntityManager());
  }
}
