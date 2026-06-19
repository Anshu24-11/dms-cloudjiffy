import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UpdateDealerStatusResDto {
  @Expose()
  @ApiProperty({ example: 'DE0001' })
  dealerCode: string;

  @Expose()
  @ApiProperty({ example: false })
  isActive: boolean;
}
