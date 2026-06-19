import { ApiProperty } from '@nestjs/swagger';
import { MetaDto } from '@shareable/dto';
import { Expose } from 'class-transformer';

export class DesignResDto {
  @Expose()
  @ApiProperty({ description: 'Design Number', example: 1 })
  designNumber: number;
}

export class DesignListResDto {
  @Expose()
  @ApiProperty({ description: 'Is error', example: false })
  isError: boolean;

  @Expose()
  @ApiProperty({
    description: 'Message',
    example: 'List of designs fetched successfully',
  })
  message: string;

  @Expose()
  @ApiProperty({
    description: 'Design List',
    type: [DesignResDto],
  })
  data: DesignResDto[];
  @Expose()
  @ApiProperty({
    type: MetaDto,
  })
  meta: MetaDto;
}
