import { ApiProperty } from '@nestjs/swagger';
import { ResponseDto } from './response.dto';
import { Expose } from 'class-transformer';

export class MetaDto {
  @ApiProperty({ type: 'number', example: 100 })
  @Expose()
  total: number;

  @ApiProperty({ type: 'number', example: 1 })
  @Expose()
  page: number;

  @ApiProperty({ type: 'number', example: 10 })
  @Expose()
  limit: number;

  @ApiProperty({ type: 'number', example: 10 })
  @Expose()
  totalPages: number;
}

export class PaginationResDto extends ResponseDto {
  @ApiProperty({
    type: MetaDto,
  })
  @Expose()
  meta: MetaDto;
}
