import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BillingPartyApprovalStatus } from '@shareable/enum/billing-party-approval-status.enum';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateBillingPartyStatusReqDto {
  @ApiProperty({
    enum: BillingPartyApprovalStatus,
    example: BillingPartyApprovalStatus.APPROVED,
  })
  @IsEnum(BillingPartyApprovalStatus)
  @IsNotEmpty()
  status: BillingPartyApprovalStatus;

  @ApiPropertyOptional({ example: 'Invalid documentation' })
  @IsString()
  @IsOptional()
  rejectionReason?: string;
}
