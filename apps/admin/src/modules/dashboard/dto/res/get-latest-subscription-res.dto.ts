import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class LatestSubscriptionResDto {
  @ApiProperty()
  @Expose()
  subscriptionCode: string;

  @ApiProperty()
  @Expose()
  manufacturerCode: string;

  @ApiProperty()
  @Expose()
  dealerCode: string;

  @ApiProperty()
  @Expose()
  manufacturerName: string;

  @ApiProperty()
  @Expose()
  createdBy: number;

  @ApiProperty()
  @Expose()
  invoiceDate: Date;

  @ApiProperty()
  @Expose()
  invoiceNumber: string;

  @ApiProperty()
  @Expose()
  allowedDealersNumber: number;

  @ApiProperty()
  @Expose()
  startDate: Date;

  @ApiProperty()
  @Expose()
  endDate: Date;

  @ApiProperty()
  @Expose()
  isActive: boolean;

  @ApiProperty()
  @Expose()
  isVerified: boolean;

  @ApiProperty()
  @Expose()
  createdAt: Date;
}
