import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class GetCreatedByListResDto {
  @Expose()
  @ApiProperty({ example: ['Admin', 'Manager'], type: [String] })
  names: string[];
}
