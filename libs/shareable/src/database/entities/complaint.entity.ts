import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ManufacturerEntity } from './manufacturer.entity';
import { DealerEntity } from './dealer.entity';
import { ComplaintStatusEnum } from '@shareable/enum';
import { ComplaintActionLogEntity } from './complaint-action-log.entity';

@Entity({ name: 'COMPLAINT' })
export class ComplaintEntity {
  @PrimaryGeneratedColumn({ name: 'ID', type: 'int' })
  id: number;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'CMPLN_NMBR', type: 'varchar', length: 20 })
  complaintNumber: string;

  @Column({ name: 'CMPLN_DATE', type: 'date' })
  complaintDate: Date;

  @Column({ name: 'CMPLN_TIME', type: 'time', nullable: true })
  complaintTime: string;

  @Column({ name: 'CMPLN_TYPE', type: 'varchar', length: 100 })
  complaintType: string;

  @Column({ name: 'CMPLN_DESC', type: 'text', nullable: true })
  complaintDescription: string;

  @Column({ name: 'CP_NAME', type: 'varchar', length: 100, nullable: true })
  concernPersonName: string;

  @Column({ name: 'CON_NMBR', type: 'varchar', length: 20, nullable: true })
  contactNumber: string;

  @Column({ name: 'REF_INVN', type: 'varchar', length: 50, nullable: true })
  referenceInvoiceNo: string;

  @Column({ name: 'INV_DATE', type: 'date', nullable: true })
  invoiceDate: Date;

  @Column({ name: 'DLR_CODE', type: 'varchar', length: 10, nullable: true })
  dealerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => DealerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'DLR_CODE', referencedColumnName: 'dealerCode' })
  dealer: DealerEntity;

  @Column({ name: 'CMP_BY', type: 'varchar', length: 100, nullable: true })
  complaintBy: string;

  @Column({
    name: 'CMP_STAT',
    type: 'enum',
    enum: ComplaintStatusEnum,
    default: ComplaintStatusEnum.PENDING,
  })
  status: ComplaintStatusEnum;

  @Column({ name: 'CRT_BY', type: 'varchar', length: 100, nullable: true })
  createdBy: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  // One complaint can have many action logs
  @OneToMany(() => ComplaintActionLogEntity, (log) => log.complaint)
  actionLogs: ComplaintActionLogEntity[];
}
