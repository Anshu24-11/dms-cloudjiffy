import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class ResponseDto {
  @Expose()
  @ApiProperty({
    example: false,
  })
  isError: boolean;

  @Expose()
  @ApiProperty({
    example: 'Success',
  })
  message: string;

  @Expose()
  @ApiProperty({
    example: {},
  })
  data: any;
}
