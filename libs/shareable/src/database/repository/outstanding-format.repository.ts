import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { OutstandingFormatEntity } from '../entities';

@Injectable()
export class OutstandingFormatRepository extends Repository<OutstandingFormatEntity> {
  constructor(private dataSource: DataSource) {
    super(OutstandingFormatEntity, dataSource.createEntityManager());
  }
}
