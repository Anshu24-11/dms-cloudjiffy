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
import { GradeEntity } from './grade.entity';

@Entity({ name: 'SUB_GRAD' })
export class SubGradeEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 20 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'SUB_GCOD', type: 'int' })
  subGradeCode: number;

  @Column({ name: 'GRD_NAME', type: 'varchar', length: 10 })
  subGradeName: string;

  @Column({ name: 'GRD_CODE', type: 'varchar', length: 15, nullable: true })
  gradeCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => GradeEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'GRD_CODE', referencedColumnName: 'gradeCode' })
  grade: GradeEntity;

  @Column({
    name: 'GRD_STWT',
    type: 'decimal',
    precision: 18,
    scale: 3,
    nullable: true,
  })
  startWeight: number;

  @Column({
    name: 'GRD_ENWT',
    type: 'decimal',
    precision: 18,
    scale: 3,
    nullable: true,
  })
  endWeight: number;

  @Column({
    name: 'RAT_DIFF',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  rateDifference: number;

  @Column({ name: 'IDX_DISP', type: 'int', nullable: true })
  displayIndex: number;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.subGradeCode}_${this.gradeCode}`;
  }
}
