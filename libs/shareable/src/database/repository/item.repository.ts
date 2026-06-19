import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { ItemEntity } from '../entities';

@Injectable()
export class ItemRepository extends Repository<ItemEntity> {
  constructor(dataSource: DataSource) {
    super(ItemEntity, dataSource.createEntityManager());
  }
}
