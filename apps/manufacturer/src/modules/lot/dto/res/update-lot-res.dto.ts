import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UpdateLotIsActiveResDto {
  @Expose()
  @ApiProperty({ example: 'LOT0001' })
  id: string;

  @Expose()
  @ApiProperty({ example: true })
  isActive: boolean;
}
