import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class GetDealersByManufacturerReqDto {
  @ApiProperty({
    description: 'Manufacturer code to filter dealers',
    example: 'TSI0001',
  })
  @IsNotEmpty()
  @IsString()
  manufacturerCode: string;
}
