import { ApiProperty } from '@nestjs/swagger';
import { BillingPartyApprovalStatus } from '@shareable/enum';
import { Expose, Transform, Type } from 'class-transformer';
import { IsBoolean, IsEmail, IsString, Matches } from 'class-validator';

export class BillingPartyApprovalResDto {
  @Expose()
  @ApiProperty({ example: 'Manufacturer A' })
  @IsString()
  manufacturerName: string;

  @Expose()
  @ApiProperty({ example: 'APPROVED' })
  approvalStatus: BillingPartyApprovalStatus;
}

export class GetBillingPartyResDto {
  @Expose()
  @ApiProperty({ example: 'DLR001' })
  @IsString()
  dealerCode: string;

  @Expose()
  @ApiProperty({ example: '1' })
  @IsString()
  billingPartyId: number;

  @Expose()
  @ApiProperty({ example: 'ABC Party' })
  @IsString()
  partyName: string;

  @Expose()
  @ApiProperty({ example: 'GST0496Z01' })
  @IsString()
  gstNumber: string | null;

  @Expose()
  @IsString()
  @ApiProperty({ example: '9876543210' })
  @Matches(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' })
  mobileNumber: string;

  @Expose()
  @ApiProperty({ example: 'abc@example.com' })
  @Transform(({ value }) => (value ? value?.toLowerCase() : value))
  @IsEmail()
  email: string;

  @Expose()
  @ApiProperty({ example: true })
  @IsBoolean()
  isActive: boolean;

  @Expose()
  @ApiProperty({ type: [BillingPartyApprovalResDto] })
  @Type(() => BillingPartyApprovalResDto)
  approvals: BillingPartyApprovalResDto[];
}
