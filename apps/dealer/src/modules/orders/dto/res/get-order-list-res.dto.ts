import { ApiProperty } from '@nestjs/swagger';
import { MetaDto } from '@shareable/dto';
import { DealerOrderStatusEnum } from '@shareable/enum';
import { Expose } from 'class-transformer';

export class OrderDataDto {
  @ApiProperty({ example: 'CMPM0001_D00001/1' })
  @Expose()
  orderNumber: string;

  @ApiProperty({ example: 'Billing Party 360' })
  @Expose()
  billingPartyName: string;

  @ApiProperty({ example: 'REF-2026-001' })
  @Expose()
  orderRefNumber: string;

  @ApiProperty({ example: 'Group 1' })
  @Expose()
  partyGroup: string;

  @ApiProperty({ example: 'Party 1' })
  @Expose()
  partyName: string;

  @ApiProperty({ example: 'Shree Ram Traders' })
  @Expose()
  address: string;

  @ApiProperty({ example: 'Item 1' })
  @Expose()
  itemName: string;

  @ApiProperty({ example: 'LOT-00001' })
  @Expose()
  lotNumber: string;

  @ApiProperty({ example: 'Grade 1' })
  @Expose()
  grade: string;

  @ApiProperty({ example: 'Sub Grade A' })
  @Expose()
  subGrade: string;

  @ApiProperty({ example: 50 })
  @Expose()
  boxPieces: number;

  @ApiProperty({ example: 1000 })
  @Expose()
  quantity: number;

  @ApiProperty({ example: '2026-03-03T10:15:30.000Z' })
  @Expose()
  orderDate: Date;

  @ApiProperty({ example: 500 })
  @Expose()
  copsPieces: number;

  @ApiProperty({ example: 250.75 })
  @Expose()
  rate: number;

  @ApiProperty({ example: 'Urgent delivery required' })
  @Expose()
  remark: string;

  @ApiProperty({ example: 'Floral Pattern' })
  @Expose()
  design: string;

  @ApiProperty({ example: 'Red' })
  @Expose()
  color: string;

  @ApiProperty({ example: 'Dark Red' })
  @Expose()
  shade: string;

  @ApiProperty({ example: 20 })
  @Expose()
  ends: number;

  @ApiProperty({ example: 44 })
  @Expose()
  width: number;

  @ApiProperty({ example: 100 })
  @Expose()
  length: number;

  @ApiProperty({ example: DealerOrderStatusEnum.APPROVED })
  @Expose()
  status: string;

  @ApiProperty({ example: 900 })
  @Expose()
  approvedQuantity: number;

  @ApiProperty({ example: 'Rajesh Sharma' })
  @Expose()
  approvedByName: string;
}

export class GetOrderListResDto {
  @ApiProperty({ type: Boolean, example: false })
  @Expose()
  isError: boolean;

  @ApiProperty({ type: String, example: 'Order list fetched successfully' })
  @Expose()
  message: string;

  @ApiProperty({ type: [OrderDataDto] })
  @Expose()
  data: OrderDataDto[];

  @ApiProperty({ type: MetaDto })
  @Expose()
  meta: MetaDto;
}
