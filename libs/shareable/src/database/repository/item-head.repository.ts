import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { ItemHeadEntity } from '../entities';

@Injectable()
export class ItemHeadRepository extends Repository<ItemHeadEntity> {
  constructor(dataSource: DataSource) {
    super(ItemHeadEntity, dataSource.createEntityManager());
  }
}
