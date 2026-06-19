import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { OrderConfigField } from '@shareable/interface/order-config.interface';
import { OrderConfigFieldDto } from '../req/order-config-field-dto';

export class GetOrderConfigResDto {
  @ApiProperty()
  @Expose()
  manufacturerCode: string;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  company: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  orderRefNo: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  partyGroup: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  party: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  address: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  itemName: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  lotNo: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  grade: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  subGrade: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  pieceBox: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  quantity: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  copsCheese: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  rate: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  remark: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  design: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  colour: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  shade: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  ends: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  width: OrderConfigField;

  @ApiProperty({ type: OrderConfigFieldDto })
  @Expose()
  length: OrderConfigField;
}
