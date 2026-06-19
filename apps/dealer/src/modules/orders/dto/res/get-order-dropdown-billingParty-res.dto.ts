import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class BillingPartyDto {
  @ApiProperty({
    example: '1',
    description: 'Unique billing party identifier',
  })
  @Expose()
  id: string;

  @ApiProperty({
    example: 'Billing Party 360',
    description: 'Billing party name',
  })
  @Expose()
  name: string;
}
