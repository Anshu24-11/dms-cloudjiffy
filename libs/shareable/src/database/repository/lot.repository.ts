import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { LotEntity } from '../entities';

@Injectable()
export class LotRepository extends Repository<LotEntity> {
  constructor(dataSource: DataSource) {
    super(LotEntity, dataSource.createEntityManager());
  }
}
