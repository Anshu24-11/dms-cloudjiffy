import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class DealerDropdownResDto {
  @Expose()
  @ApiProperty({ example: 'DLR001' })
  dealerCode: string;

  @Expose()
  @ApiProperty({ example: 'John Dealer' })
  dealerName: string;
}
