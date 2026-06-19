import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { LedMasterEntity } from '../entities';

@Injectable()
export class LedMasterRepository extends Repository<LedMasterEntity> {
  constructor(dataSource: DataSource) {
    super(LedMasterEntity, dataSource.createEntityManager());
  }
}
