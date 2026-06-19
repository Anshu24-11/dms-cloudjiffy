import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class FilterListResponseDto {
  @Expose()
  @ApiProperty()
  manufacturers: string[];

  @Expose()
  @ApiProperty()
  subscriptions: string[];

  @Expose()
  @ApiProperty()
  dealers: string[];
}
