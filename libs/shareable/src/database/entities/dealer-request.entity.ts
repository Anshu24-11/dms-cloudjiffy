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
import { DealerEntity } from './dealer.entity';
import { DealerStatusEnum } from '@shareable/enum';
import { SubscriptionPermissions } from '@shareable/interface';

@Entity({ name: 'DEALER_REQUEST' })
export class DealerRequestEntity {
  @PrimaryGeneratedColumn({ name: 'ID', type: 'int' })
  id: number;

  @Column({ name: 'DLR_CODE', type: 'varchar', length: 50 })
  dealerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => DealerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'DLR_CODE', referencedColumnName: 'dealerCode' })
  dealer: DealerEntity;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({
    name: 'REQ_STAT',
    type: 'enum',
    enum: DealerStatusEnum,
    default: DealerStatusEnum.PENDING,
  })
  status: DealerStatusEnum;

  @Column({ name: 'REQ_DATE', type: 'datetime' })
  requestDate: Date;

  @Column({ name: 'DLR_PRMISN', type: 'json', nullable: true })
  permissions: SubscriptionPermissions;

  @Column({ name: 'RES_DATE', type: 'datetime', nullable: true })
  responseDate: Date;

  @Column({ name: 'RES_BY', type: 'varchar', length: 100, nullable: true })
  responseBy: string;

  @Column({ name: 'REJ_REAS', type: 'text', nullable: true })
  rejectionReason: string | null;

  @Column({ name: 'REQ_REMA', type: 'text', nullable: true })
  requestRemark: string | null;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
