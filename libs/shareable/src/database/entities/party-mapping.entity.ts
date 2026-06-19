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
import { PartyEntity } from './party.entity';
import { PartyGroupEntity } from './party-group.entity';
import { DealerEntity } from './dealer.entity';

@Entity({ name: 'MAP_LDAD' })
export class PartyMappingEntity {
  @PrimaryColumn({ name: 'ID', type: 'varchar', length: 40 })
  id: string;

  @Column({ name: 'MNF_CODE', type: 'varchar', length: 10 })
  manufacturerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => ManufacturerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' })
  manufacturer: ManufacturerEntity;

  @Column({ name: 'LED_CODE', type: 'char', length: 6 })
  ledgerCode: string;

  @Column({ name: 'ADR_CODE', type: 'char', length: 6 })
  partyCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => PartyEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'ADR_CODE', referencedColumnName: 'partyCode' })
  party: PartyEntity;

  @Column({ name: 'GRP_CODE', type: 'char', length: 6 })
  groupCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => PartyGroupEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'GRP_CODE', referencedColumnName: 'groupCode' })
  partyGroup: PartyGroupEntity;

  @Column({ name: 'DLR_CODE', type: 'varchar', length: 6 })
  dealerCode: string;

  // Virtual relation - no FK constraint in DB
  @ManyToOne(() => DealerEntity, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'DLR_CODE', referencedColumnName: 'dealerCode' })
  dealer: DealerEntity;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    this.id = `${this.manufacturerCode}_${this.ledgerCode}_${this.partyCode}_${this.dealerCode}`;
  }
}
