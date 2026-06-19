import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class PartyGroupDto {
  @ApiProperty({
    example: 'G001',
    description: 'Party group code',
  })
  @Expose()
  groupCode: string;

  @ApiProperty({
    example: 'Group 1',
    description: 'Party group name',
  })
  @Expose()
  groupName: string;
}
