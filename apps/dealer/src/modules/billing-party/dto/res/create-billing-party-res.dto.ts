import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class CreateBillingPartyResDto {
  @Expose()
  @ApiProperty({ example: '1' })
  id: number;

  @Expose()
  @ApiProperty({ example: 'John Doe Enterprise' })
  partyName: string;

  @Expose()
  @ApiProperty({ example: 'john@example.com' })
  email: string;

  @Expose()
  @ApiProperty({ example: '22AAAAA0000A1Z5' })
  gstNumber: string | null;

  @Expose()
  @ApiProperty({ example: '9876543210' })
  mobileNumber: string;

  @Expose()
  @ApiProperty({ example: '123, Main Street, New Delhi' })
  address: string;

  @Expose()
  @ApiProperty({ example: true })
  isActive: boolean;

  @Expose()
  @ApiProperty({ example: '2026-02-10T11:15:01Z' })
  createdAt: Date;
}
