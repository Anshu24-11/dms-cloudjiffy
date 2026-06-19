import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { SyncStatusEntity } from '../entities';

@Injectable()
export class SyncStatusRepository extends Repository<SyncStatusEntity> {
  constructor(private dataSource: DataSource) {
    super(SyncStatusEntity, dataSource.createEntityManager());
  }
}
