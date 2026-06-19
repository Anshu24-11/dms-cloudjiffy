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
import { ItemGroupEntity } from './item-group.entity';
import { ItemHeadEntity } from './item-head.entity';
import { HsnEntity } from './hsn.entity';

@Entity({ name: 'ITM_MAST' })
export class ItemEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 20 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'ITM_CODE', type: 'char', length: 5 })
  itemCode: string;

  @Column({ name: 'ITM_NAME', type: 'varchar', length: 255 })
  itemName: string;

  @Column({ name: 'IGP_CODE', type: 'char', length: 5 })
  itemGroupCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ItemGroupEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'IGP_CODE', referencedColumnName: 'itemGroupCode' })
  itemGroup: ItemGroupEntity;

  @Column({ name: 'IHD_CODE', type: 'char', length: 5 })
  itemHeadCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ItemHeadEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'IHD_CODE', referencedColumnName: 'itemHeadCode' })
  itemHead: ItemHeadEntity;

  @Column({ name: 'HSN_CODE', type: 'char', length: 10, nullable: true })
  hsnCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => HsnEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'HSN_CODE', referencedColumnName: 'hsnCode' })
  hsn: HsnEntity;

  @Column({ name: 'ITM_UNIT', type: 'varchar', length: 20, nullable: true })
  itemUnit: string;

  @Column({ name: 'IS_ACTIVE', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.itemCode}`;
  }
}
