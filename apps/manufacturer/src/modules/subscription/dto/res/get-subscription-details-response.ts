import { Expose } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GetDealerResDto {
  @Expose()
  @ApiProperty({ example: 'DE0001' })
  dealerCode?: string;

  @Expose()
  @ApiProperty({ example: 'deep' })
  dealerName?: string;

  @Expose()
  @ApiProperty({ example: '6541236987598741236' })
  gstNumber?: string | null;

  @Expose()
  @ApiProperty({ example: '6578453245' })
  mobileNumber?: string;

  @Expose()
  @ApiPropertyOptional({ example: 'jay' })
  contactPerson?: string;

  @Expose()
  @ApiPropertyOptional({ example: '6578954123' })
  whatsappNumber?: string;

  @Expose()
  @ApiProperty({ example: 'deep@gmail.com' })
  email?: string;

  @Expose()
  @ApiProperty({ example: false })
  isActive?: boolean;
}

export class GetSubscriptionDetailsResDto {
  @Expose()
  @ApiProperty({ example: 'SUBS0001' })
  subscriptionCode?: string;

  @Expose()
  @ApiProperty({ type: Number, example: 10 })
  allowedDealersNumber: number;

  @Expose()
  @ApiProperty({ type: Number, example: 10 })
  activeDealerCount: number;

  @Expose()
  @ApiProperty({ type: Number, example: 10 })
  inactiveDealerCount: number;

  @Expose()
  @ApiProperty({ example: '2026-01-01T00:00:00.000Z' })
  startDate?: Date;

  @Expose()
  @ApiProperty({ example: '2026-12-31T23:59:59.999Z' })
  endDate?: Date;

  @Expose()
  @ApiProperty({ type: [GetDealerResDto] })
  dealers: GetDealerResDto[];
}
