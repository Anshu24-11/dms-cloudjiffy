import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { ComplaintEntity } from '../entities';

@Injectable()
export class ComplaintRepository extends Repository<ComplaintEntity> {
  constructor(dataSource: DataSource) {
    super(ComplaintEntity, dataSource.createEntityManager());
  }
}
