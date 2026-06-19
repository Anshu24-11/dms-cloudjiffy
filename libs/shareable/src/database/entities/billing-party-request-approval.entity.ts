import { BillingPartyApprovalStatus } from '@shareable/enum/billing-party-approval-status.enum';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { BillingPartyEntity } from './billing-party.entity';
import { ManufacturerEntity } from './manufacturer.entity';

@Entity({ name: 'BLG_PRTY_REQ_APRVL' })
export class BillingPartyRequestApprovalEntity {
  @PrimaryGeneratedColumn({ name: 'ID', type: 'int' })
  id: number;

  @Column({ name: 'BLG_PRTY_ID', type: 'int' })
  billingPartyId: number;

  @Column({ name: 'DLR_CODE', type: 'varchar', length: 50 })
  dealerCode: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 50 })
  manufacturerCode: string;

  @Column({
    name: 'APRVL_STAT',
    type: 'enum',
    default: BillingPartyApprovalStatus.PENDING,
    enum: BillingPartyApprovalStatus,
  })
  approvalStatus: BillingPartyApprovalStatus;

  @Column({ name: 'REQ_REMARK', type: 'varchar', length: 500, nullable: true })
  requestRemark: string;

  @Column({ name: 'RJCT_REASON', type: 'varchar', length: 500, nullable: true })
  rejectionReason: string | null;

  @Column({ name: 'APPROVED_BY', type: 'varchar', nullable: true })
  approvedBy?: string;

  @Column({ name: 'APPROVED_AT', type: 'datetime', nullable: true })
  approvedAt?: Date;

  @Column({ name: 'REJECTED_BY', type: 'varchar', nullable: true })
  rejectedBy?: string;

  @Column({ name: 'REJECTED_AT', type: 'datetime', nullable: true })
  rejectedAt?: Date;

  @Column({ name: 'CREATED_BY', type: 'varchar', nullable: true })
  createdBy?: string;

  @Column({ name: 'UPDATED_BY', type: 'varchar', nullable: true })
  updatedBy?: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @ManyToOne(() => BillingPartyEntity, (bp) => bp.approvals, {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({
    name: 'BLG_PRTY_ID', // column in approval table
    referencedColumnName: 'id', // PK in BillingPartyEntity
  })
  billingParty: BillingPartyEntity;

  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({
    name: 'MNF_CODE',
    referencedColumnName: 'manufacturerCode',
  })
  manufacturer: ManufacturerEntity;
}
