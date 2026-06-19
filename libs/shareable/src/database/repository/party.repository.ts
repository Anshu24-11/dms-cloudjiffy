import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { PartyEntity } from '../entities';

@Injectable()
export class PartyRepository extends Repository<PartyEntity> {
  constructor(dataSource: DataSource) {
    super(PartyEntity, dataSource.createEntityManager());
  }
}
