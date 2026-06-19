import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class ToggleStatusResponseDto {
  @Expose()
  @ApiProperty({ example: '0001' })
  subscriptionCode: string;

  @Expose()
  @ApiProperty({ example: true })
  isActive: boolean;
}
