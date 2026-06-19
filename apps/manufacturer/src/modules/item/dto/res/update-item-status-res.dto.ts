import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UpdateItemStatusResDto {
  @Expose()
  @ApiProperty({ example: 'ITM001' })
  itemCode: string;

  @Expose()
  @ApiProperty({ example: true })
  isActive: boolean;
}
