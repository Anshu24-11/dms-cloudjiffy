import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class RateDto {
  @ApiProperty({
    example: 285.75,
    description: 'Item rate',
  })
  @Expose()
  itemRate: number;
}
