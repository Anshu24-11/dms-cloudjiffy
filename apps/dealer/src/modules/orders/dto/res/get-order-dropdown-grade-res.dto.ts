import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
export class GradeDto {
  @ApiProperty({
    example: 'GCMP01',
    description: 'Grade code',
  })
  @Expose()
  gradeCode: string;

  @ApiProperty({
    example: 'Grade 1',
    description: 'Grade name',
  })
  @Expose()
  gradeName: string;
}
