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

@Entity({ name: 'DEG_MAST' })
export class DesignEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 20 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'DEG_CODE', type: 'int' })
  designCode: number;

  @Column({ name: 'DEG_DESC', type: 'varchar', length: 250 })
  designDescription: string;

  @Column({
    name: 'DEG_RATE',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  designRate: number;

  @Column({ name: 'LST_DATE', type: 'date', nullable: true })
  lastDate: Date;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.designCode}`;
  }
}
