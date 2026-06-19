import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UpdateStatusResDto {
  @Expose()
  @ApiProperty({ example: 'DE0001' })
  manufacturerCode: string;

  @Expose()
  @ApiProperty({ example: false })
  isActive: boolean;
}
