import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { PartyGroupEntity } from '../entities';

@Injectable()
export class PartyGroupRepository extends Repository<PartyGroupEntity> {
  constructor(dataSource: DataSource) {
    super(PartyGroupEntity, dataSource.createEntityManager());
  }
}
