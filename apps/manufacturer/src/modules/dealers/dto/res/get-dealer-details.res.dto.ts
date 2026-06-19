import { Expose, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class BillingPartyDetailsResDto {
  @ApiProperty({ example: 101 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'ABC Traders Pvt Ltd' })
  @Expose()
  partyName: string;

  @ApiProperty({ example: '29ABCDE1234F1Z5' })
  @Expose()
  gstNumber: string | null;

  @ApiProperty({ example: '9876543210' })
  @Expose()
  mobileNumber: string;

  @ApiProperty({ example: 'billing@abctraders.com' })
  @Expose()
  email: string;

  @ApiProperty({ example: true })
  @Expose()
  isActive: boolean;
}
class BillingPartyApprovalResDto {
  @ApiProperty({ example: 1 })
  @Expose()
  requestId: number;

  @ApiProperty({ example: 'APPROVED' })
  @Expose()
  approvalStatus: string;

  @ApiProperty({ type: BillingPartyDetailsResDto })
  @Expose()
  @Type(() => BillingPartyDetailsResDto)
  billingParties: BillingPartyDetailsResDto;
}
export class GetDealerDetailsResDto {
  @ApiProperty({ example: 'DLR-00012' })
  @Expose()
  dealerCode: string;

  @ApiProperty({ example: 'Sharma Auto Dealers' })
  @Expose()
  dealerName: string;

  @ApiProperty({ example: '45, Industrial Area, Delhi - 110001' })
  @Expose()
  address: string;

  @ApiProperty({ example: '9876543210' })
  @Expose()
  mobileNumber: string;

  @ApiProperty({ example: 'Rajesh Sharma' })
  @Expose()
  contactPerson: string;

  @ApiProperty({ example: 'contact@sharmaauto.com' })
  @Expose()
  email: string;

  @ApiProperty({ example: 3 })
  @Expose()
  activeBillingPartiesCount: number;

  @ApiProperty({ example: 1 })
  @Expose()
  inactiveBillingPartiesCount: number;

  @ApiProperty({ type: [BillingPartyApprovalResDto] })
  @Expose()
  @Type(() => BillingPartyApprovalResDto)
  approvals: BillingPartyApprovalResDto[];
}
