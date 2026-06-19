import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { BillingPartyDto } from './get-order-dropdown-billingParty-res.dto';
import { GradeDto } from './get-order-dropdown-grade-res.dto';
import { ItemNameDto } from './get-order-dropdown-itemName-res.dto';
import { PartyGroupDto } from './get-order-dropdown-partyGroup-res.dto';
import { PartyNameDto } from './get-order-dropdown-partyName.res.dto';
import { SubGradeDto } from './get-order-dropdown-subGrade-res.dto';
import { LotNoDTO } from './get-order-dropdown-lotNo-res.dto';
import { DealerOrderStatusEnum } from '@shareable/enum';

export class EditOrderDataResDto {
  @ApiProperty({ type: BillingPartyDto })
  @Expose()
  billingParty: BillingPartyDto | null;

  @ApiProperty({ type: PartyGroupDto })
  @Expose()
  partyGroup: PartyGroupDto | null;

  @ApiProperty({ type: PartyNameDto })
  @Expose()
  partyName: PartyNameDto | null;

  @ApiProperty({ type: ItemNameDto })
  @Expose()
  itemName: ItemNameDto | null;

  @ApiProperty({ type: GradeDto })
  @Expose()
  grade: GradeDto | null;

  @ApiProperty({ type: SubGradeDto })
  @Expose()
  subGrade: SubGradeDto | null;

  @ApiProperty({ type: LotNoDTO })
  @Expose()
  lotNumber: LotNoDTO | null;

  @ApiProperty({ example: 'CMPM0001_D00001/1' })
  @Expose()
  id: string;

  @ApiProperty({ example: 'MNF01' })
  @Expose()
  manufacturerCode: string;

  @ApiProperty({ example: 'DLR001' })
  @Expose()
  dealerCode: string;

  @ApiProperty({ example: 'ORD12345' })
  @Expose()
  orderNumber: string;

  @ApiProperty({ example: '2026-03-10' })
  @Expose()
  orderDate: Date;

  @ApiProperty({ example: 25 })
  @Expose()
  boxPieces: number;

  @ApiProperty({ example: 150.75 })
  @Expose()
  itemQuantity: number;

  @ApiProperty({ example: 300 })
  @Expose()
  copsPieces: number;

  @ApiProperty({ example: 250.5 })
  @Expose()
  itemRate: number;

  @ApiProperty({ example: 300 })
  @Expose()
  mrpRate: number;

  @ApiProperty({ example: 37612.5 })
  @Expose()
  itemAmount: number;

  @ApiProperty({ example: '2026-03-10T10:15:00Z' })
  @Expose()
  entryDate: Date;

  @ApiProperty({
    enum: DealerOrderStatusEnum,
    example: DealerOrderStatusEnum.APPROVED,
  })
  @Expose()
  orderStatus: string;

  @ApiProperty({ example: '2026-03-11T12:00:00Z', nullable: true })
  @Expose()
  approvalDate: Date;

  @ApiProperty({ example: 'Urgent delivery required' })
  @Expose()
  orderRemark: string;

  @ApiProperty({ example: 1001 })
  @Expose()
  orderNumber1: number;

  @ApiProperty({ example: 'REF2026-001', nullable: true })
  @Expose()
  orderRefNumber: string;

  @ApiProperty({
    enum: DealerOrderStatusEnum,
    example: DealerOrderStatusEnum.APPROVED,
    nullable: true,
  })
  @Expose()
  approvalStatus: string;

  @ApiProperty({ example: 'Admin User', nullable: true })
  @Expose()
  approvedByName: string;

  @ApiProperty({ example: 150.75 })
  @Expose()
  approvedQuantity: number;

  @ApiProperty({ example: 5.5, nullable: true })
  @Expose()
  agePercentage: number;

  @ApiProperty({ example: 'Striped', nullable: true })
  @Expose()
  itemDesign: string;

  @ApiProperty({ example: 'Blue', nullable: true })
  @Expose()
  itemColor: string;

  @ApiProperty({ example: 'Dark Blue', nullable: true })
  @Expose()
  shadeName: string;

  @ApiProperty({ example: 500, nullable: true })
  @Expose()
  beamEnds: number;

  @ApiProperty({ example: 48.5, nullable: true })
  @Expose()
  beamWidth: number;

  @ApiProperty({ example: 120.75, nullable: true })
  @Expose()
  beamLength: number;

  @ApiProperty({ example: '2026-03-10T10:00:00Z' })
  @Expose()
  createdAt: Date;

  @ApiProperty({ example: '2026-03-10T11:00:00Z' })
  @Expose()
  updatedAt: Date;
}
