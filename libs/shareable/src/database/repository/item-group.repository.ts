import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { ItemGroupEntity } from '../entities';

@Injectable()
export class ItemGroupRepository extends Repository<ItemGroupEntity> {
  constructor(dataSource: DataSource) {
    super(ItemGroupEntity, dataSource.createEntityManager());
  }
}
