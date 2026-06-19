import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { ManufacturerEntity } from '../entities';

@Injectable()
export class ManufacturerRepository extends Repository<ManufacturerEntity> {
  constructor(dataSource: DataSource) {
    super(ManufacturerEntity, dataSource.createEntityManager());
  }
}
