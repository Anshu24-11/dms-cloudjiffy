import { ApiProperty } from '@nestjs/swagger';
import { IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { OrderConfigFieldDto } from './order-config-field-dto';

export class UpsertOrderConfigReqDto {
  @ApiProperty()
  @IsString()
  mnfCode: string;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  company: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  orderRefNo: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  partyGroup: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  party: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  address: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  itemName: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  lotNo: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  grade: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  subGrade: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  pieceBox: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  quantity: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  copsCheese: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  rate: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  remark: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  design: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  colour: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  shade: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  ends: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  width: OrderConfigFieldDto;

  @ApiProperty({ type: OrderConfigFieldDto })
  @ValidateNested()
  @Type(() => OrderConfigFieldDto)
  length: OrderConfigFieldDto;
}
