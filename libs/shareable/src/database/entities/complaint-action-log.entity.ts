import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ComplaintEntity } from './complaint.entity';

@Entity({ name: 'COMPLAINT_ACTION_LOG' })
export class ComplaintActionLogEntity {
  @PrimaryGeneratedColumn({ name: 'ID', type: 'int' })
  id: number;

  @Column({ name: 'CMP_ID', type: 'int' })
  complaintId: number;

  // Foreign key relation to Complaint
  @ManyToOne(() => ComplaintEntity, (complaint) => complaint.actionLogs, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'CMP_ID' })
  complaint: ComplaintEntity;

  @Column({ name: 'FLW_DATE', type: 'date', nullable: true })
  followUpDate: Date;

  @Column({ name: 'FLW_BY', type: 'varchar', length: 100, nullable: true })
  followUpBy: string;

  @Column({ name: 'CON_PRSN', type: 'varchar', length: 100, nullable: true })
  contactPerson: string;

  @Column({ name: 'ACTN_DESC', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'IS_VISIT', type: 'boolean', default: false })
  isVisited: boolean;

  @Column({ name: 'VST_DATE', type: 'date', nullable: true })
  visitedDate: Date;

  @Column({ name: 'VST_DESC', type: 'text', nullable: true })
  visitDescription: string;

  // Closing details - populated when complaint is closed
  @Column({ name: 'IS_CLOSE', type: 'boolean', default: false })
  isClosingEntry: boolean;

  @Column({ name: 'CLS_REMA', type: 'text', nullable: true })
  closingRemark: string;

  @Column({ name: 'CLS_DATE', type: 'datetime', nullable: true })
  closingDate: Date;

  @Column({ name: 'CLS_BY', type: 'varchar', length: 100, nullable: true })
  closingBy: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
