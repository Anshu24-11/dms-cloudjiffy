import { ApiProperty } from '@nestjs/swagger';
import { BillingPartyApprovalStatus } from '@shareable/enum';
import { Expose } from 'class-transformer';

export class AddRequestApprovalResDto {
  @Expose()
  @ApiProperty({ example: 123 })
  billingPartyId: number;

  @Expose()
  @ApiProperty({ example: 'DLR001' })
  dealerCode: string;

  @Expose()
  @ApiProperty({ example: 'MNF001' })
  manufacturerCode: string;

  @Expose()
  @ApiProperty({ example: 'PENDING' })
  approvalStatus: BillingPartyApprovalStatus;

  @Expose()
  @ApiProperty({ example: '2026-02-10T13:26:08Z' })
  createdAt: Date;
}
