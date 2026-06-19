import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';
import { ManufacturerCodeDto } from './get-order-manufacturer-code.dto';

export class GetDropDownLotNoDto extends ManufacturerCodeDto {
  @ApiProperty({ description: 'Item Code', type: String })
  @IsString()
  @IsNotEmpty()
  itemCode: string;
}
