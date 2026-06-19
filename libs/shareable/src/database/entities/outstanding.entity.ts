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
import { DealerEntity } from './dealer.entity';

@Entity({ name: 'RPT_OS' })
export class OutstandingEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 50 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'CMP_CODE', type: 'varchar', length: 10, nullable: true })
  companyCode: string;

  @Column({ name: 'BRN_CODE', type: 'char', length: 2, nullable: true })
  branchCode: string;

  @Column({ name: 'TRN_CODE', type: 'varchar', length: 14, nullable: true })
  transactionCode: string;

  @Column({ name: 'BIL_DATE', type: 'date', nullable: true })
  billDate: Date;

  @Column({ name: 'BIL_NMBR', type: 'varchar', length: 20, nullable: true })
  billNumber: string;

  @Column({
    name: 'BIL_NETA',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  netAmount: number;

  @Column({ name: 'DUE_DAYS', type: 'int', nullable: true })
  creditDays: number;

  @Column({ name: 'DUE_DATE', type: 'date', nullable: true })
  dueDate: Date;

  @Column({
    name: 'TOT_RAMT',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  totalReceiptAmount: number;

  @Column({
    name: 'BALANCE',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  dueAmount: number;

  // CUS_CODE as dealer code
  @Column({ name: 'CUS_CODE', type: 'char', length: 6, nullable: true })
  dealerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => DealerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'CUS_CODE', referencedColumnName: 'dealerCode' })
  dealer: DealerEntity;

  @Column({ name: 'EMP_NAME', type: 'varchar', length: 50, nullable: true })
  collectionMan: string;

  @Column({ name: 'LED_NAME', type: 'varchar', length: 50, nullable: true })
  partyName: string;

  @Column({ name: 'ARE_NAME', type: 'varchar', length: 50, nullable: true })
  areaName: string;

  @Column({ name: 'AGE_NAME', type: 'varchar', length: 50, nullable: true })
  agentName: string;

  @Column({ name: 'GRP_NAME', type: 'varchar', length: 50, nullable: true })
  groupName: string;

  @Column({ name: 'LED_PHON', type: 'varchar', length: 13, nullable: true })
  partyPhone: string;

  @Column({ name: 'AGE_PHON', type: 'varchar', length: 13, nullable: true })
  agentPhone: string;

  @Column({ name: 'CMP_ALIS', type: 'varchar', length: 30, nullable: true })
  companyAlias: string;

  @Column({ name: 'OFF_ADDR', type: 'varchar', length: 250, nullable: true })
  officeAddress: string;

  @Column({ name: 'DLY_NAME', type: 'varchar', length: 150, nullable: true })
  deliveryPartyName: string;

  @Column({ name: 'DLY_ADDR', type: 'varchar', length: 250, nullable: true })
  deliveryAddress: string;

  @Column({ name: 'SAL_MANS', type: 'varchar', length: 50, nullable: true })
  salesMan: string;

  @Column({
    name: 'BIL_QNTY',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  quantity: number;

  @Column({
    name: 'INT_RATE',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  interestRate: number;

  @Column({ name: 'GST_NMBR', type: 'varchar', length: 15, nullable: true })
  gstNumber: string;

  @Column({ name: 'LED_CODE', type: 'varchar', length: 20, nullable: true })
  partyCode: string;

  @Column({ name: 'ITM_DEGN', type: 'varchar', length: 40, nullable: true })
  brandDesign: string;

  @Column({ name: 'CMP_NAME', type: 'varchar', length: 150, nullable: true })
  companyName: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.companyCode}_${this.branchCode}_${this.transactionCode}`;
  }
}
