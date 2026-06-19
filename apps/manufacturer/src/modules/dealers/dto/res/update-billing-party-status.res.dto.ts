import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateBillingPartyStatusResDto {
  @ApiProperty({
    example: '1',
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'APPROVED',
    description: 'Current approval status of the billing party',
  })
  @Expose()
  approvalStatus: string;
}
