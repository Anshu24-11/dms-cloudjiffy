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

@Entity({ name: 'CMP_MAST' })
export class CompanyEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 20 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'CMP_CODE', type: 'varchar', length: 6 })
  companyCode: string;

  @Column({ name: 'CMP_NAME', type: 'varchar', length: 150 })
  companyName: string;

  @Column({ name: 'OFF_ADDR', type: 'varchar', length: 250, nullable: true })
  officeAddress: string;

  @Column({ name: 'FAC_ADDR', type: 'varchar', length: 250, nullable: true })
  factoryAddress: string;

  @Column({ name: 'CMP_VERS', type: 'varchar', length: 6, nullable: true })
  companyVersion: string;

  @Column({ name: 'BUS_CODE', type: 'varchar', length: 2, nullable: true })
  businessCode: string;

  @Column({ name: 'OFF_PHON', type: 'varchar', length: 50, nullable: true })
  officePhone: string;

  @Column({ name: 'GST_NMBR', type: 'varchar', length: 15, nullable: true })
  gstNumber: string;

  @Column({ name: 'CMP_EMID', type: 'varchar', length: 50, nullable: true })
  email: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.companyCode}`;
  }
}
