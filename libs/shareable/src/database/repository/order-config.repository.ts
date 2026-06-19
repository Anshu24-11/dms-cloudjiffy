import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { OrderConfigEntity } from '../entities';

@Injectable()
export class OrderConfigRepository extends Repository<OrderConfigEntity> {
  constructor(dataSource: DataSource) {
    super(OrderConfigEntity, dataSource.createEntityManager());
  }
}
