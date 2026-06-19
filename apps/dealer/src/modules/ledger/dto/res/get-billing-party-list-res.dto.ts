import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class GetLedgerBillingPartyListResDto {
  @ApiProperty({ example: 'Amit Shah' })
  @Expose()
  key: string;
  @ApiProperty({ example: 'Amit Shah' })
  @Expose()
  value: string;
}
