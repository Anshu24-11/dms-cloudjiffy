import { ApiProperty } from '@nestjs/swagger';
import { BillingPartyApprovalStatus } from '@shareable/enum/billing-party-approval-status.enum';
import { Expose } from 'class-transformer';

export class GetBillingPartyResDto {
  @Expose()
  @ApiProperty({ example: 'DLR001' })
  dealerCode: string;

  @Expose()
  @ApiProperty({ example: 'ABC Party' })
  partyName: string;

  @Expose()
  @ApiProperty({ example: 'GST000' })
  gstNumber: string | null;

  @Expose()
  @ApiProperty({ example: '9876543210' })
  mobileNumber: string;

  @Expose()
  @ApiProperty({ example: 'abc@example.com' })
  email: string;

  @Expose()
  @ApiProperty({ example: true })
  isActive: boolean;

  @Expose()
  approvals: BillingPartyApprovalResDto[];
}

export class BillingPartyApprovalResDto {
  @Expose()
  @ApiProperty({ example: 'Manufacturer A' })
  manufacturerName: string;

  @Expose()
  @ApiProperty({ example: 'approved' })
  approvalStatus: BillingPartyApprovalStatus;
}
