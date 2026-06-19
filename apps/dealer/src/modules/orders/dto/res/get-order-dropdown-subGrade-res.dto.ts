import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class SubGradeDto {
  @ApiProperty({
    example: '2',
    description: 'Sub grade code',
  })
  @Expose()
  subGradeCode: number;

  @ApiProperty({
    example: 'SG02',
    description: 'Sub grade name',
  })
  @Expose()
  subGradeName: string;

  @ApiProperty({
    example: '2',
    description: 'Rate difference',
  })
  @Expose()
  rateDifference: number;
}
