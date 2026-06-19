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

@Entity({ name: 'HSN_MAST' })
export class HsnEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 21 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;
  // Virtual relation - no FK constraint in DB

  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'HSN_CODE', type: 'char', length: 10 })
  hsnCode: string;

  @Column({ name: 'HSN_DESC', type: 'varchar', length: 200, nullable: true })
  hsnDescription?: string;

  @Column({
    name: 'GST_RATE',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  gstRate?: number;

  @Column({ name: 'HSN_TYPE', type: 'char', length: 1, nullable: true })
  hsnType?: string;

  @Column({
    name: 'GST_RAT1',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  gstRate1?: number;

  @Column({
    name: 'GST_CESS',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  gstCess?: number;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.hsnCode}`;
  }
}
