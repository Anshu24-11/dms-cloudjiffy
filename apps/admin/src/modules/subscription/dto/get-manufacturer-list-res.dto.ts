import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class ManufacturerOptionDto {
  @Expose()
  @ApiProperty({ example: 'MF0001' })
  manufacturerCode: string;

  @Expose()
  @ApiProperty({ example: 'Manufacturer Name' })
  manufacturerName: string;
}

export class GetManufacturerListResDto {
  @Expose()
  @ApiProperty({
    type: [ManufacturerOptionDto],
    description: 'List of all manufacturers',
  })
  manufacturers: ManufacturerOptionDto[];
}
