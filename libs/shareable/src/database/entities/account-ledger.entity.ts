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
import { CompanyEntity } from './company.entity';
import { DealerEntity } from './dealer.entity';

@Entity({ name: 'ACC_CRDR' })
export class AccountLedgerEntity {
  @PrimaryGeneratedColumn({ name: 'ID', type: 'int' })
  id: number;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'DLR_CODE', type: 'varchar', length: 10, nullable: true })
  dealerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => DealerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'DLR_CODE', referencedColumnName: 'dealerCode' })
  dealer: DealerEntity;

  @Column({ name: 'CMP_CODE', type: 'varchar', length: 6 })
  companyCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => CompanyEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'CMP_CODE', referencedColumnName: 'companyCode' })
  company: CompanyEntity;

  @Column({ name: 'BRN_CODE', type: 'char', length: 3, nullable: true })
  branchCode: string;

  @Column({ name: 'TRN_CODE', type: 'varchar', length: 16 })
  transactionCode: string;

  @Column({ name: 'TRN_SRNO', type: 'char', length: 2 })
  transactionSerialNo: string;

  @Column({ name: 'VOU_TYPE', type: 'varchar', length: 6, nullable: true })
  voucherType: string;

  @Column({ name: 'USR_CODE', type: 'varchar', length: 6, nullable: true })
  userCode: string;

  @Column({ name: 'LED_CODE', type: 'char', length: 6 })
  ledgerCode: string;

  @Column({ name: 'BOK_CODE', type: 'char', length: 6, nullable: true })
  bookCode: string;

  @Column({
    name: 'DBT_AMNT',
    type: 'decimal',
    precision: 18,
    scale: 2,
    default: 0.0,
  })
  debitAmount: number;

  @Column({
    name: 'CRD_AMNT',
    type: 'decimal',
    precision: 18,
    scale: 2,
    default: 0.0,
  })
  creditAmount: number;

  @Column({ name: 'TRN_NARR', type: 'text', nullable: true })
  transactionNarration: string;

  @Column({ name: 'BIL_NMBR', type: 'varchar', length: 25, nullable: true })
  billNumber: string;

  @Column({ name: 'CHQ_NMBR', type: 'varchar', length: 20, nullable: true })
  chequeNumber: string;

  @Column({ name: 'LHD_CODE', type: 'char', length: 4, nullable: true })
  ledgerHeadCode: string;

  @Column({ name: 'TRN_DATE', type: 'date' })
  transactionDate: Date;

  // Denormalized fields for display
  @Column({ name: 'CMP_NAME', type: 'varchar', length: 150, nullable: true })
  companyName: string;

  @Column({ name: 'CMP_ADDR', type: 'varchar', length: 300, nullable: true })
  companyAddress: string;

  @Column({ name: 'CMP_GSTN', type: 'varchar', length: 15, nullable: true })
  companyGstNumber: string;

  @Column({ name: 'CMP_PHON', type: 'varchar', length: 50, nullable: true })
  companyPhone: string;

  @Column({ name: 'LED_NAME', type: 'varchar', length: 150, nullable: true })
  ledgerName: string;

  @Column({ name: 'BOK_NAME', type: 'varchar', length: 150, nullable: true })
  bookName: string;

  @Column({ name: 'LHD_NAME', type: 'varchar', length: 100, nullable: true })
  ledgerHeadName: string;

  @Column({ name: 'GRP_NAME', type: 'varchar', length: 100, nullable: true })
  groupName: string;

  @Column({ name: 'GRP_CODE', type: 'varchar', length: 6, nullable: true })
  groupCode: string;

  @Column({ name: 'LED_ADDR', type: 'varchar', length: 300, nullable: true })
  ledgerAddress: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
