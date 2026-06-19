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

@Entity({ name: 'PAY_TERM' })
export class PaymentTermEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 20 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'PAY_CODE', type: 'int', nullable: true })
  paymentCode: number;

  @Column({ name: 'PAY_NAME', type: 'varchar', length: 15, nullable: true })
  paymentName: string;

  @Column({
    name: 'PAY_PERC',
    type: 'decimal',
    precision: 9,
    scale: 2,
    nullable: true,
  })
  paymentPercentage: number;

  @Column({ name: 'PAY_TYPE', type: 'char', length: 1, nullable: true })
  paymentType: string;

  @Column({ name: 'DUE_DAYS', type: 'int', nullable: true })
  dueDays: number;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.paymentCode}`;
  }
}
