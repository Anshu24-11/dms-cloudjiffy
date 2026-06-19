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

@Entity({ name: 'REF_ADDR' })
export class PartyEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 20 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'ADR_CODE', type: 'varchar', length: 6 })
  partyCode: string;

  @Column({ name: 'ADR_NAME', type: 'varchar', length: 60 })
  partyName: string;

  @Column({
    name: 'ADR_DETA',
    type: 'varchar',
    length: 300,
    nullable: true,
    default: null,
  })
  address: string | null;

  @Column({
    name: 'PHO_NMBR',
    type: 'varchar',
    length: 50,
    nullable: true,
    default: null,
  })
  phoneNumber: string | null;

  @Column({
    name: 'GST_NMBR',
    type: 'varchar',
    length: 15,
    nullable: true,
    default: null,
  })
  gstNumber: string | null;

  @Column({
    name: 'PIN_CODE',
    type: 'varchar',
    length: 6,
    nullable: true,
    default: null,
  })
  pinCode: string | null;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.partyCode}`;
  }
}
