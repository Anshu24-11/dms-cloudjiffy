import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ManufacturerEntity } from './manufacturer.entity';
import { FormatColumn, GroupByColumn } from '@shareable/interface';
import { DealerEntity } from './dealer.entity';

@Entity({ name: 'OUTSTANDING_FORMAT' })
export class OutstandingFormatEntity {
  @PrimaryGeneratedColumn({ name: 'ID', type: 'int' })
  id: number;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'DLR_CODE', type: 'varchar', length: 50 })
  dealerCode: string;

  @ManyToOne(() => DealerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'DLR_CODE', referencedColumnName: 'dealerCode' })
  dealer: DealerEntity;

  @Column({ name: 'FMT_NAME', type: 'varchar', length: 100 })
  formatName: string;

  @Column({ name: 'FMT_COLS', type: 'json' })
  formatColumns: FormatColumn[];

  @Column({ name: 'GRP_COLS', type: 'json', nullable: true })
  groupByColumns: GroupByColumn[];

  @Column({ name: 'IS_DEFAULT', type: 'boolean', default: false })
  isDefault: boolean;

  @Column({ name: 'IS_ACTIVE', type: 'boolean', default: true })
  isActive: boolean;

  @Column({ name: 'CREATED_BY', type: 'varchar', length: 100, nullable: true })
  createdBy: string;

  @Column({ name: 'UPDATED_BY', type: 'varchar', length: 100, nullable: true })
  updatedBy: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
