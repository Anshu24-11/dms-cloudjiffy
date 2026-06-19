import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common/decorators';
import { CompanyEntity } from '../entities';

@Injectable()
export class CompanyRepository extends Repository<CompanyEntity> {
  constructor(dataSource: DataSource) {
    super(CompanyEntity, dataSource.createEntityManager());
  }
}
