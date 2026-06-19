import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { BillingPartyRequestApprovalEntity } from './billing-party-request-approval.entity';

@Entity({ name: 'BLG_PARTY_MAST' })
export class BillingPartyEntity {
  @PrimaryGeneratedColumn({ name: 'ID', type: 'int' })
  id: number;

  @Column({ name: 'DLR_CODE', type: 'varchar', length: 50 })
  dealerCode: string;

  @Column({ name: 'PRTY_NAME', type: 'varchar', length: 150 })
  partyName: string;

  @Column({ name: 'GST_NMBR', type: 'varchar', length: 15, nullable: true })
  gstNumber: string | null;

  @Column({ name: 'PRTY_ADDR', type: 'varchar', length: 250, nullable: true })
  address: string;

  @Column({ name: 'PRTY_PHON', type: 'varchar', length: 15, nullable: true })
  mobileNumber: string;

  @Column({ name: 'PRTY_EMID', type: 'varchar', length: 50, nullable: true })
  email: string;

  @Column({ name: 'IS_ACTIVE', type: 'boolean', default: true })
  isActive: boolean;

  @Column({ name: 'CREATED_BY', type: 'varchar', nullable: true })
  createdBy?: string;

  @Column({ name: 'UPDATED_BY', type: 'varchar', nullable: true })
  updatedBy?: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @OneToMany(
    () => BillingPartyRequestApprovalEntity,
    (approval) => approval.billingParty,
  )
  approvals: BillingPartyRequestApprovalEntity[];
}
