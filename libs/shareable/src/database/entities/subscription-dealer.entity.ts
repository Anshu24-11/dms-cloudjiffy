import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { SubscriptionEntity } from './subscription.entity';
import { DealerEntity } from './dealer.entity';
import { ManufacturerEntity } from './manufacturer.entity';

@Entity({ name: 'SUBS_DLR' })
export class SubscriptionDealerEntity {
  @PrimaryGeneratedColumn({ name: 'ID', type: 'int' })
  id: number;

  @Column({ name: 'SUBS_CODE', type: 'varchar', length: 8 })
  subscriptionCode: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 8 })
  manufacturerCode: string;

  @Column({ name: 'DLR_CODE', type: 'varchar', length: 8 })
  dealerCode: string;

  @Column({ name: 'IS_ACTIVE_IN_SUBS', type: 'boolean', default: false })
  isActiveInSubscription: boolean;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => SubscriptionEntity, {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({
    name: 'SUBS_CODE',
    referencedColumnName: 'subscriptionCode',
  })
  subscription: SubscriptionEntity;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({
    name: 'MNF_CODE',
    referencedColumnName: 'manufacturerCode',
  })
  manufacturer: ManufacturerEntity;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => DealerEntity, {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({
    name: 'DLR_CODE',
    referencedColumnName: 'dealerCode',
  })
  dealer: DealerEntity;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
