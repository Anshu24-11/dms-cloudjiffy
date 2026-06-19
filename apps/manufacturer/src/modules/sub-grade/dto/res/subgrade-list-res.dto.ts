import { ApiProperty } from '@nestjs/swagger';
import { MetaDto } from '@shareable/dto';
import { Expose } from 'class-transformer';

export class SubgradesListDataDto {
  @ApiProperty({ description: 'Grade', example: 'string' })
  @Expose()
  grade: string;

  @ApiProperty({ description: 'Sub Grade', example: 'string' })
  @Expose()
  subGrade: string;
}

export class SubgradeListResDto {
  @ApiProperty({ example: false })
  @Expose()
  isError: boolean;

  @ApiProperty({ example: 'Sub-grades List fetched successfully' })
  @Expose()
  message: string;

  @ApiProperty({
    type: [SubgradesListDataDto],
  })
  @Expose()
  data: SubgradesListDataDto[];

  @ApiProperty({
    type: MetaDto,
  })
  @Expose()
  meta: MetaDto;
}
