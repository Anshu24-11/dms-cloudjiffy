import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';
import { ManufacturerCodeDto } from './get-order-manufacturer-code.dto';

export class GetDropDownPartyNameDto extends ManufacturerCodeDto {
  @ApiProperty({ description: 'Party Group Code', type: String })
  @IsString()
  @IsNotEmpty()
  partyGroupCode: string;
}
