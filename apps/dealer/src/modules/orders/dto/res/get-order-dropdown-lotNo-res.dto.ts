import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class LotNoDTO {
  @ApiProperty({
    example: 'LOT-00001',
    description: 'Lot number',
  })
  @Expose()
  lotNumber: string;

  @ApiProperty({
    example: 'LOT-00001',
    description: 'Lot name',
  })
  @Expose()
  lotName: string;
}
