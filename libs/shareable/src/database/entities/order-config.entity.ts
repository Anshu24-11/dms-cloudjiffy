import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { OrderConfigField } from '@shareable/interface';

@Entity({ name: 'ORDR_CONFIG' })
export class OrderConfigEntity {
  @PrimaryColumn({ name: 'MNF_CODE', type: 'varchar', length: 50 })
  manufacturerCode: string;

  @Column({ name: 'COMPANY', type: 'json' })
  company: OrderConfigField;

  @Column({ name: 'ORDER_REF_NO', type: 'json' })
  orderRefNo: OrderConfigField;

  @Column({ name: 'PARTY_GROUP', type: 'json' })
  partyGroup: OrderConfigField;

  @Column({ name: 'PARTY', type: 'json' })
  party: OrderConfigField;

  @Column({ name: 'ADDRESS', type: 'json' })
  address: OrderConfigField;

  @Column({ name: 'ITEM_NAME', type: 'json' })
  itemName: OrderConfigField;

  @Column({ name: 'LOT_NO', type: 'json' })
  lotNo: OrderConfigField;

  @Column({ name: 'GRADE', type: 'json' })
  grade: OrderConfigField;

  @Column({ name: 'SUB_GRADE', type: 'json' })
  subGrade: OrderConfigField;

  @Column({ name: 'PIECES_BOX', type: 'json' })
  pieceBox: OrderConfigField;

  @Column({ name: 'QUANTITY', type: 'json' })
  quantity: OrderConfigField;

  @Column({ name: 'COPS_CHEESE', type: 'json' })
  copsCheese: OrderConfigField;

  @Column({ name: 'RATE', type: 'json' })
  rate: OrderConfigField;

  @Column({ name: 'REMARK', type: 'json' })
  remark: OrderConfigField;

  @Column({ name: 'DESIGN', type: 'json' })
  design: OrderConfigField;

  @Column({ name: 'COLOUR', type: 'json' })
  colour: OrderConfigField;

  @Column({ name: 'SHADE', type: 'json' })
  shade: OrderConfigField;

  @Column({ name: 'ENDS', type: 'json' })
  ends: OrderConfigField;

  @Column({ name: 'WIDTH', type: 'json' })
  width: OrderConfigField;

  @Column({ name: 'LENGTH', type: 'json' })
  length: OrderConfigField;

  @Column({ name: 'CREATED_BY', type: 'varchar', nullable: true })
  createdBy?: string;

  @Column({ name: 'UPDATED_BY', type: 'varchar', nullable: true })
  updatedBy?: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
