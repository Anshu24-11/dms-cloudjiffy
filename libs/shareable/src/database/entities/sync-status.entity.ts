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

@Entity({ name: 'SYNC_STATUS' })
export class SyncStatusEntity {
  @PrimaryGeneratedColumn({ name: 'ID', type: 'int' })
  id: number;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  @Column({ name: 'TBL_NAME', type: 'varchar', length: 50 })
  tableName: string;

  @Column({ name: 'LAST_SYNC', type: 'datetime', nullable: true })
  lastSyncAt: Date;

  @Column({ name: 'SYNC_STATUS', type: 'varchar', length: 20, nullable: true })
  status: string;

  @Column({ name: 'REMARKS', type: 'text', nullable: true })
  remarks: string;

  @ManyToOne(() => ManufacturerEntity, {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
