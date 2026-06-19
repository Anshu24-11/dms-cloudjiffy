import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ManufacturerEntity } from './manufacturer.entity';
import { ItemEntity } from './item.entity';

@Entity({ name: 'LOT_MAST' })
export class LotEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 40 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'LOT_NMBR', type: 'varchar', length: 25 })
  lotNumber: string;

  @Column({ name: 'ITM_CODE', type: 'varchar', length: 5 })
  itemCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ItemEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'ITM_CODE', referencedColumnName: 'itemCode' })
  item: ItemEntity;

  @Column({ name: 'IS_ACTIVE', type: 'boolean', default: true, nullable: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.lotNumber}`;
  }
}
