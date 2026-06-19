import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class DropdownCreatedByListResDto {
  @Expose()
  @ApiProperty({
    description: 'Created by',
    example: ['Admin', 'John Doe'],
  })
  createdBy: string[];
}
