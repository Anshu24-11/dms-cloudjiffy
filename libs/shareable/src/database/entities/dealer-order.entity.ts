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
import { ItemEntity } from './item.entity';
import { LotEntity } from './lot.entity';
import { GradeEntity } from './grade.entity';
import { SubGradeEntity } from './sub-grade.entity';
import { PartyGroupEntity } from './party-group.entity';
import { PartyEntity } from './party.entity';
import { DealerEntity } from './dealer.entity';
import { BillingPartyEntity } from './billing-party.entity';

@Entity({ name: 'DLR_ORDR' })
export class DealerOrderEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 40 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'CUS_CODE', type: 'char', length: 6 })
  dealerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => DealerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'CUS_CODE', referencedColumnName: 'dealerCode' })
  dealer: DealerEntity;

  @Column({ name: 'BLG_PRTY_ID', type: 'int' })
  billingPartyId: number;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => BillingPartyEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'BLG_PRTY_ID', referencedColumnName: 'id' })
  billingParty: BillingPartyEntity;

  @Column({ name: 'ORD_NMBR', type: 'varchar', length: 20 })
  orderNumber: string;

  @Column({ name: 'ORD_DATE', type: 'date' })
  orderDate: Date;

  @Column({ name: 'ITM_CODE', type: 'char', length: 5 })
  itemCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ItemEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'ITM_CODE', referencedColumnName: 'itemCode' })
  item: ItemEntity;

  @Column({ name: 'ITM_LOTN', type: 'varchar', length: 20 })
  lotNumber: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => LotEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'ITM_LOTN', referencedColumnName: 'lotNumber' })
  lot: LotEntity;

  @Column({ name: 'ITM_GRAD', type: 'varchar', length: 15 })
  itemGrade: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => GradeEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'ITM_GRAD', referencedColumnName: 'gradeCode' })
  grade: GradeEntity;

  @Column({ name: 'SUB_GCOD', type: 'int' })
  subGradeCode: number;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => SubGradeEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'SUB_GCOD', referencedColumnName: 'subGradeCode' })
  subGrade: SubGradeEntity;

  @Column({ name: 'ITM_PCES', type: 'int' })
  boxPieces: number;

  @Column({ name: 'ITM_QNTY', type: 'decimal', precision: 18, scale: 3 })
  itemQuantity: number;

  @Column({ name: 'COP_PCES', type: 'int' })
  copsPieces: number;

  @Column({ name: 'ITM_RATE', type: 'decimal', precision: 18, scale: 2 })
  itemRate: number;

  @Column({ name: 'MRP_RATE', type: 'decimal', precision: 18, scale: 2 })
  mrpRate: number;

  @Column({ name: 'ITM_AMNT', type: 'decimal', precision: 18, scale: 2 })
  itemAmount: number;

  @Column({
    name: 'ENT_DATE',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  entryDate: Date;

  @Column({ name: 'ORD_STAT', type: 'char', length: 1 })
  orderStatus: string;

  @Column({ name: 'APP_DATE', type: 'datetime', nullable: true })
  approvalDate: Date;

  @Column({ name: 'ORD_REMA', type: 'text' })
  orderRemark: string;

  @Column({ name: 'ORD_NMB1', type: 'int' })
  orderNumber1: number;

  @Column({ name: 'GRP_CODE', type: 'char', length: 6, nullable: true })
  groupCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => PartyGroupEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'GRP_CODE', referencedColumnName: 'groupCode' })
  partyGroup: PartyGroupEntity;

  @Column({ name: 'ADR_CODE', type: 'char', length: 6, nullable: true })
  partyCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => PartyEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'ADR_CODE', referencedColumnName: 'partyCode' })
  party: PartyEntity;

  @Column({ name: 'ORD_REFN', type: 'varchar', length: 20, nullable: true })
  orderRefNumber: string;

  @Column({ name: 'APP_STAT', type: 'char', length: 1, nullable: true })
  approvalStatus: string;

  @Column({ name: 'APP_BYNM', type: 'varchar', length: 50, nullable: true })
  approvedByName: string;

  @Column({ name: 'APP_QNTY', type: 'decimal', precision: 18, scale: 3 })
  approvedQuantity: number;

  @Column({
    name: 'AGE_PERC',
    type: 'decimal',
    precision: 18,
    scale: 2,
    default: 0.0,
    nullable: true,
  })
  agePercentage: number;

  // Additional fields from Figma mapping
  @Column({ name: 'ITM_DEGN', type: 'varchar', length: 20, nullable: true })
  itemDesign: string;

  @Column({ name: 'ITM_COLN', type: 'varchar', length: 20, nullable: true })
  itemColor: string;

  @Column({ name: 'SHD_NAME', type: 'varchar', length: 50, nullable: true })
  shadeName: string;

  @Column({ name: 'BEM_ENDS', type: 'int', nullable: true })
  beamEnds: number;

  @Column({
    name: 'BEM_WDTH',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  beamWidth: number;

  @Column({
    name: 'BEM_LNTH',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  beamLength: number;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.orderNumber}`;
  }
}
