import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ManufacturerEntity } from './manufacturer.entity';
import { SubscriptionTypeEnum } from '@shareable/enum';
import { SubscriptionPermissions } from '@shareable/interface';

@Entity({ name: 'SUBS_MAST' })
export class SubscriptionEntity {
  @PrimaryColumn({ name: 'SUBS_CODE', type: 'varchar', length: 50 })
  subscriptionCode: string;

  @Column({ name: 'MNF_CODE', type: 'varchar' })
  manufacturerCode: string;

  @ManyToOne(() => ManufacturerEntity, {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({
    name: 'MNF_CODE',
    referencedColumnName: 'manufacturerCode',
  })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'ALLOW_DLRSNO', type: 'bigint', default: 0 })
  allowedDealersNumber: number;

  @Column({
    name: 'SUBS_TYPE',
    type: 'enum',
    enum: SubscriptionTypeEnum,
  })
  subscriptionType: SubscriptionTypeEnum;

  @Column({ name: 'START_DATE', type: 'timestamp' })
  startDate: Date;

  @Column({ name: 'END_DATE', type: 'timestamp' })
  endDate: Date;

  @Column({ name: 'INVC_NMBR', type: 'varchar' })
  invoiceNumber: string;

  @Column({ name: 'INVC_DATE', type: 'timestamp' })
  invoiceDate: Date;

  @Column({ name: 'SUBS_PRMISN', type: 'json' })
  subscriptionPermissions: SubscriptionPermissions;

  @Column({ name: 'IS_ACTIVE', type: 'boolean', default: true })
  isActive: boolean;

  @Column({ name: 'IS_VERIFIED', type: 'boolean', default: false })
  isVerified: boolean;

  @Column({ name: 'DLR_CODES', type: 'simple-array', nullable: true })
  dealerCodes: string[] | null;

  @Column({ name: 'CREATED_BY', type: 'varchar', nullable: true })
  createdBy?: string;

  @Column({ name: 'UPDATED_BY', type: 'varchar', nullable: true })
  updatedBy?: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
