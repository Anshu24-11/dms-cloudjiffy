import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class FetchPartyDetailsResDto {
  @Expose()
  @ApiProperty({
    description: 'Party Name',
    example: 'John Doe',
  })
  partyName: string;

  @Expose()
  @ApiProperty({
    description: 'Party Address',
    example: '123 Main St, Springfield',
  })
  address: string;

  @Expose()
  @ApiProperty({
    description: 'Group Name',
    example: 'North Zone',
  })
  groupName: string;
}
