import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ManufacturerCodeDto } from './get-order-manufacturer-code.dto';

export class GetDropDownRateDto extends ManufacturerCodeDto {
  @ApiProperty({ description: 'Item Code', type: String })
  @IsString()
  @IsNotEmpty()
  itemCode: string;

  @ApiProperty({ description: 'Grade Name', type: String })
  @IsString()
  @IsNotEmpty()
  gradeName: string;

  @ApiProperty({ description: 'Sub Grade Code', type: Number })
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  subGradeCode: number;
}
