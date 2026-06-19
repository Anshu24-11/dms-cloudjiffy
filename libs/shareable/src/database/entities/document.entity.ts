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
import { CompanyEntity } from './company.entity';
import { DocumentTypeEnum } from '../../enum/document-type.enum';

@Entity({ name: 'DOC_PRINT' })
export class DocumentEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar' })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'CMP_CODE', type: 'char', length: 4 })
  companyCode: string;

  @ManyToOne(() => CompanyEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'CMP_CODE', referencedColumnName: 'companyCode' })
  company: CompanyEntity;

  @Column({ name: 'BRN_CODE', type: 'char', length: 2 })
  branchCode: string;

  @Column({ name: 'TRN_CODE', type: 'char', length: 14 })
  transactionCode: string;

  @Column({ name: 'BIL_DATE', type: 'datetime', nullable: true })
  billDate: Date;

  @Column({ name: 'BIL_NMBR', type: 'varchar', length: 20, nullable: true })
  billNumber: string;

  @Column({ name: 'LED_CODE', type: 'char', length: 6, nullable: true })
  ledgerCode: string;

  @Column({ name: 'BOK_CODE', type: 'char', length: 6, nullable: true })
  bookCode: string;

  @Column({ name: 'BIL_PCES', type: 'int', nullable: true })
  billPieces: number;

  @Column({
    name: 'BIL_QNTY',
    type: 'decimal',
    precision: 18,
    scale: 3,
    nullable: true,
  })
  billQuantity: number;

  @Column({
    name: 'BIL_NETA',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  billNetAmount: number;

  @Column({ name: 'LED_NAME', type: 'varchar', length: 250, nullable: true })
  ledgerName: string;

  @Column({ name: 'BOK_NAME', type: 'varchar', length: 100, nullable: true })
  bookName: string;

  @Column({
    name: 'DOC_TYPE',
    type: 'enum',
    enum: DocumentTypeEnum,
    nullable: true,
  })
  documentType: DocumentTypeEnum;

  @Column({ name: 'CUS_CODE', type: 'char', length: 6, nullable: true })
  dealerCode: string;

  @ManyToOne(() => DealerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'CUS_CODE', referencedColumnName: 'dealerCode' })
  dealer: DealerEntity;

  @Column({ name: 'LED_PHON', type: 'varchar', length: 15, nullable: true })
  ledgerPhone: string;

  @Column({ name: 'DOC_NAME', type: 'varchar', length: 50, nullable: true })
  documentName: string;

  @Column({ name: 'BIL_FILE', type: 'varchar', length: 45, nullable: true })
  billFile: string;

  @Column({ name: 'GST_NMBR', type: 'varchar', length: 16, nullable: true })
  gstNumber: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.companyCode}_${this.branchCode}_${this.transactionCode}`;
  }
}
