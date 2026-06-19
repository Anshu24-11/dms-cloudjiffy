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
import { PartyGroupEntity } from './party-group.entity';
import { PartyEntity } from './party.entity';
import { ItemEntity } from './item.entity';
import { LotEntity } from './lot.entity';
import { GradeEntity } from './grade.entity';
import { SubGradeEntity } from './sub-grade.entity';
import { PaymentTermEntity } from './payment-term.entity';
import { DealerEntity } from './dealer.entity';
import { BillingPartyEntity } from './billing-party.entity';

@Entity({ name: 'DLR_SCHT' })
export class DeliveryOrderEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 40 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'BLG_PRTY_ID', type: 'int' })
  billingPartyId: number;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => BillingPartyEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'BLG_PRTY_ID', referencedColumnName: 'id' })
  billingParty: BillingPartyEntity;

  @Column({ name: 'BIL_DATE', type: 'datetime' })
  billDate: Date;

  @Column({ name: 'BIL_NMBR', type: 'varchar', length: 20 })
  deliveryOrderNumber: string;

  @Column({ name: 'GRP_CODE', type: 'char', length: 4, nullable: true })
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

  @Column({ name: 'ITM_CODE', type: 'char', length: 5, nullable: true })
  itemCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ItemEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'ITM_CODE', referencedColumnName: 'itemCode' })
  item: ItemEntity;

  @Column({ name: 'ORD_NMBR', type: 'varchar', length: 20, nullable: true })
  orderNumber: string;

  @Column({ name: 'ORD_DATE', type: 'datetime', nullable: true })
  orderDate: Date;

  @Column({
    name: 'SCH_QNTY',
    type: 'decimal',
    precision: 18,
    scale: 3,
    nullable: true,
  })
  quantity: number;

  @Column({
    name: 'BAL_QNTY',
    type: 'decimal',
    precision: 18,
    scale: 3,
    nullable: true,
  })
  balanceQuantity: number;

  @Column({ name: 'SCH_PCES', type: 'int', nullable: true })
  boxPieces: number;

  @Column({ name: 'ORD_ID', type: 'int', nullable: true })
  orderId: number;

  @Column({
    name: 'ORD_RATE',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  orderRate: number;

  @Column({ name: 'LOT_NMBR', type: 'varchar', length: 45, nullable: true })
  lotNumber: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => LotEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'LOT_NMBR', referencedColumnName: 'lotNumber' })
  lot: LotEntity;

  @Column({ name: 'ITM_GRAD', type: 'varchar', length: 15, nullable: true })
  itemGrade: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => GradeEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'ITM_GRAD', referencedColumnName: 'gradeCode' })
  grade: GradeEntity;

  @Column({
    name: 'ITM_RATE',
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
  })
  itemRate: number;

  @Column({ name: 'SUB_GCOD', type: 'int', nullable: true })
  subGradeCode: number;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => SubGradeEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'SUB_GCOD', referencedColumnName: 'subGradeCode' })
  subGrade: SubGradeEntity;

  @Column({ name: 'PAY_CODE', type: 'int', nullable: true })
  paymentCode: number;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => PaymentTermEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'PAY_CODE', referencedColumnName: 'paymentCode' })
  paymentTerm: PaymentTermEntity;

  @Column({ name: 'COM_REQD', type: 'boolean', nullable: true })
  advancedReceived: boolean;

  @Column({ name: 'APP_DATE', type: 'datetime', nullable: true })
  approvalDate: Date;

  @Column({ name: 'APP_BYNM', type: 'varchar', length: 50, nullable: true })
  approvedByName: string;

  @Column({
    name: 'APP_QNTY',
    type: 'decimal',
    precision: 18,
    scale: 3,
    default: 0.0,
    nullable: true,
  })
  approvedQuantity: number;

  @Column({ name: 'APP_REMA', type: 'text', nullable: true })
  approvalRemark: string;

  @Column({ name: 'BIL_REMA', type: 'text', nullable: true })
  billRemark: string;

  @Column({ name: 'COP_PCES', type: 'int', nullable: true })
  copsPieces: number;

  @Column({ name: 'PDS_COMP', type: 'char', length: 4, nullable: true })
  pdsCompany: string;

  @Column({ name: 'PDS_BRAN', type: 'char', length: 2, nullable: true })
  pdsBranch: string;

  @Column({ name: 'PDS_TRAN', type: 'char', length: 14, nullable: true })
  pdsTransaction: string;

  @Column({
    name: 'PDS_QNTY',
    type: 'decimal',
    precision: 18,
    scale: 3,
    default: 0.0,
    nullable: true,
  })
  saleQuantity: number;

  @Column({ name: 'BIL_NMB1', type: 'int', nullable: true })
  billNumber1: number;

  @Column({ name: 'CLN_NMBR', type: 'varchar', length: 20, nullable: true })
  challanNumber: string;

  @Column({ name: 'CLN_DATE', type: 'datetime', nullable: true })
  challanDate: Date;

  @Column({
    name: 'DSP_QNTY',
    type: 'decimal',
    precision: 18,
    scale: 3,
    default: 0.0,
    nullable: true,
  })
  dspQuantity: number;

  @Column({ name: 'EWY_NMBR', type: 'varchar', length: 20, nullable: true })
  ewayBillNumber: string;

  @Column({ name: 'EWY_DATE', type: 'date', nullable: true })
  ewayBillDate: Date;

  @Column({ name: 'VEH_NMBR', type: 'varchar', length: 20, nullable: true })
  vehicleNumber: string;

  @Column({ name: 'LRN_NMBR', type: 'varchar', length: 20, nullable: true })
  lrNumber: string;

  @Column({ name: 'LRN_DATE', type: 'datetime', nullable: true })
  lrDate: Date;

  @Column({ name: 'EIN_NMBR', type: 'varchar', length: 100, nullable: true })
  eInvoiceNumber: string;

  @Column({ name: 'CUS_CODE', type: 'char', length: 6 })
  dealerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => DealerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'CUS_CODE', referencedColumnName: 'dealerCode' })
  dealer: DealerEntity;

  @Column({
    name: 'BAS_RATE',
    type: 'decimal',
    precision: 18,
    scale: 4,
    default: 0.0,
    nullable: true,
  })
  basicRate: number;

  @Column({
    name: 'MRP_RATE',
    type: 'decimal',
    precision: 18,
    scale: 4,
    default: 0.0,
    nullable: true,
  })
  mrpRate: number;

  @Column({
    name: 'SCH_RATE',
    type: 'decimal',
    precision: 18,
    scale: 4,
    default: 0.0,
    nullable: true,
  })
  netRate: number;

  @Column({ name: 'APP_STAT', type: 'varchar', length: 1, nullable: true })
  approvalStatus: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.deliveryOrderNumber}`;
  }
}
