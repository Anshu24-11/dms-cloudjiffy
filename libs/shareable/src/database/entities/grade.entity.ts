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

@Entity({ name: 'GRD_MAST' })
export class GradeEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 30 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'GRD_CODE', type: 'varchar', length: 15 })
  gradeCode: string;

  @Column({ name: 'GRD_NAME', type: 'varchar', length: 20 })
  gradeName: string;

  @Column({ name: 'IDX_DISP', type: 'int', nullable: true })
  displayIndex: number;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.gradeCode}`;
  }
}
