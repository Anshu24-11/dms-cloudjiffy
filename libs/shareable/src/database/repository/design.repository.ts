import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { DesignEntity } from '../entities';

@Injectable()
export class DesignRepository extends Repository<DesignEntity> {
  constructor(dataSource: DataSource) {
    super(DesignEntity, dataSource.createEntityManager());
  }
}
