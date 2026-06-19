import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class ManufacturerCodeDto {
  @ApiProperty({
    description: 'Manufacturer Code',
    example: 'CMPM0001',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  manufacturerCode: string;
}
