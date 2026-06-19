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
import { ItemHeadEntity } from './item-head.entity';

@Entity({ name: 'ITM_GRUP' })
export class ItemGroupEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 20 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'IGP_CODE', type: 'char', length: 5 })
  itemGroupCode: string;

  @Column({ name: 'IGP_NAME', type: 'varchar', length: 50 })
  itemGroupName: string;

  @Column({ name: 'IHD_CODE', type: 'char', length: 5 })
  itemHeadCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ItemHeadEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'IHD_CODE', referencedColumnName: 'itemHeadCode' })
  itemHead: ItemHeadEntity;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.itemGroupCode}`;
  }
}
