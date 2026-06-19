import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { PartyMappingEntity } from '../entities';

@Injectable()
export class PartyMappingRepository extends Repository<PartyMappingEntity> {
  constructor(dataSource: DataSource) {
    super(PartyMappingEntity, dataSource.createEntityManager());
  }
}
