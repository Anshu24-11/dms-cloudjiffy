import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class GetFormatDropdownResDto {
  @ApiProperty({ description: 'Format ID', example: 123 })
  @Expose()
  id: number;

  @ApiProperty({ description: 'Format Name', example: 'Tech Mahindra' })
  @Expose()
  formatName: string;
}
