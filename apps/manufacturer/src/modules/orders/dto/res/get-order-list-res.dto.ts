import { ApiProperty } from '@nestjs/swagger';
import { MetaDto } from '@shareable/dto';
import { Expose } from 'class-transformer';

export class OrderDataDto {
  @ApiProperty()
  @Expose()
  orderNumber: string;

  @ApiProperty()
  @Expose()
  billingPartyName: string;

  @ApiProperty()
  @Expose()
  orderRefNumber: string;

  @ApiProperty()
  @Expose()
  partyGroup: string;

  @ApiProperty()
  @Expose()
  partyName: string;

  @ApiProperty()
  @Expose()
  address: string;

  @ApiProperty()
  @Expose()
  itemName: string;

  @ApiProperty()
  @Expose()
  lotNumber: string;

  @ApiProperty()
  @Expose()
  grade: string;

  @ApiProperty()
  @Expose()
  subGrade: string;

  @ApiProperty()
  @Expose()
  boxPieces: number;

  @ApiProperty()
  @Expose()
  quantity: number;

  @ApiProperty()
  @Expose()
  orderDate: Date;

  @ApiProperty()
  @Expose()
  copsPieces: string;

  @ApiProperty()
  @Expose()
  rate: number;

  @ApiProperty()
  @Expose()
  remark: string;

  @ApiProperty()
  @Expose()
  design: string;

  @ApiProperty()
  @Expose()
  color: string;

  @ApiProperty()
  @Expose()
  shade: string;

  @ApiProperty()
  @Expose()
  ends: string;

  @ApiProperty()
  @Expose()
  width: string;

  @ApiProperty()
  @Expose()
  length: string;

  @ApiProperty()
  @Expose()
  status: string;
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

  @ApiProperty()
  @Expose()
  meta: MetaDto;
}
