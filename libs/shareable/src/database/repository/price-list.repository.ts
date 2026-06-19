import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { PriceListEntity } from '../entities';

@Injectable()
export class PriceListRepository extends Repository<PriceListEntity> {
  constructor(dataSource: DataSource) {
    super(PriceListEntity, dataSource.createEntityManager());
  }
}
