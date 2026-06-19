import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class PartyNameDto {
  @ApiProperty({
    example: 'P00001',
    description: 'Unique party code',
  })
  @Expose()
  partyCode: string;

  @ApiProperty({
    example: 'Party 1',
    description: 'Party name',
  })
  @Expose()
  partyName: string;

  @ApiProperty({
    example: 'Ahmedabad, Gujarat',
    description: 'Address',
  })
  @Expose()
  address: string;
}
