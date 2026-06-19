import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { HsnEntity } from '../entities';

@Injectable()
export class HsnRepository extends Repository<HsnEntity> {
  constructor(dataSource: DataSource) {
    super(HsnEntity, dataSource.createEntityManager());
  }
}
