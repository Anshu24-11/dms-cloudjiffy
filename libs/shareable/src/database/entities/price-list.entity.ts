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
import { ItemEntity } from './item.entity';

@Entity({ name: 'PRC_LIST' })
export class PriceListEntity {
  @PrimaryGeneratedColumn({ name: 'ID', type: 'int' })
  id: number;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'ITM_CODE', type: 'char', length: 5 })
  itemCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ItemEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'ITM_CODE', referencedColumnName: 'itemCode' })
  item: ItemEntity;

  @Column({ name: 'ITM_RATE', type: 'decimal', precision: 18, scale: 2 })
  itemRate: number;

  @Column({ name: 'EFF_DATE', type: 'datetime' })
  effectiveDate: Date;

  @Column({ name: 'ITM_GRAD', type: 'varchar', length: 10 })
  gradeName: string;

  @Column({ name: 'SUB_GCOD', type: 'int' })
  subGradeCode: number;

  @Column({ name: 'GRD_NAME', type: 'varchar', length: 40 })
  subGradeName: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
