import { ApiProperty } from '@nestjs/swagger';
import { MetaDto } from '@shareable/dto';
import { Expose } from 'class-transformer';

export class GradesListDataDto {
  @ApiProperty({ example: 'GCMP501' })
  @Expose()
  gradeCode: string;

  @ApiProperty({ example: 'Grade 501' })
  @Expose()
  grade: string;
}

export class GradeListResDto {
  @ApiProperty({ example: false })
  @Expose()
  isError: boolean;

  @ApiProperty({ example: 'Grades List fetched successfully' })
  @Expose()
  message: string;

  @ApiProperty({
    type: [GradesListDataDto],
  })
  @Expose()
  data: GradesListDataDto[];

  @ApiProperty({
    type: MetaDto,
  })
  @Expose()
  meta: MetaDto;
}
