import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class ExpiringSubscriptionResDto {
  @ApiProperty()
  @Expose()
  subscriptionCode: string;

  @ApiProperty()
  @Expose()
  manufacturerName: string;

  @ApiProperty()
  @Expose()
  createdBy: string;

  @ApiProperty()
  @Expose()
  invoiceDate: Date;

  @ApiProperty()
  @Expose()
  invoiceNumber: string;

  @ApiProperty()
  @Expose()
  manufacturerCode: string;

  @ApiProperty()
  @Expose()
  dealerCode: string;

  @ApiProperty()
  @Expose()
  allowedDealersNumber: number;

  @ApiProperty()
  @Expose()
  endDate: Date;

  @ApiProperty()
  @Expose()
  startDate: Date;

  @ApiProperty()
  @Expose()
  isActive: boolean;

  @ApiProperty()
  @Expose()
  isVerified: boolean;
}
