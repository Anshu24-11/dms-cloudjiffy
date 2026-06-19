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

@Entity({ name: 'LED_MAST' })
export class LedMasterEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 50 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'LED_CODE', type: 'char', length: 6 })
  ledCode: string;

  @Column({ name: 'LED_NAME', type: 'varchar', length: 100 })
  ledName: string;

  @Column({ name: 'LHD_CODE', type: 'char', length: 3 })
  ledgerHeadCode: string;

  @Column({ name: 'OFF_ADDR', type: 'varchar', length: 200, nullable: true })
  officeAddress?: string;

  @Column({ name: 'GST_NMBR', type: 'varchar', length: 15, nullable: true })
  gstNumber?: string;

  @Column({ name: 'LED_PANN', type: 'varchar', length: 50, nullable: true })
  panNumber?: string;

  @Column({ name: 'GRP_CODE', type: 'char', length: 4, nullable: true })
  groupCode?: string;

  @Column({ name: 'CRE_DAYS', type: 'int' })
  creditDays: number;

  @Column({ name: 'CRE_LIMI', type: 'int' })
  creditLimit: number;

  @Column({ name: 'EMA_ADDR', type: 'varchar', length: 200, nullable: true })
  emailAddress?: string;

  @Column({ name: 'CON_PERS', type: 'varchar', length: 50, nullable: true })
  contactPerson?: string;

  @Column({ name: 'ARE_CODE', type: 'char', length: 4, nullable: true })
  areaCode?: string;

  @Column({ name: 'MOB_NMBR', type: 'varchar', length: 40, nullable: true })
  mobileNumber?: string;

  @Column({ name: 'OFF_NMBR', type: 'varchar', length: 40, nullable: true })
  officeNumber?: string;

  @Column({ name: 'EMP_CODE', type: 'int', nullable: true })
  employeeCode?: number;

  @Column({ name: 'FLD_NAME', type: 'varchar', length: 15, nullable: true })
  fieldName?: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.ledCode}`;
  }
}
