import { Expose } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SubscriptionTypeEnum } from '@shareable/enum';
import { SubscriptionPermissions } from '@shareable/interface';

export class CreateSubscriptionResponseDto {
  @Expose()
  @ApiProperty({ example: '0001' })
  subscriptionCode?: string;

  @Expose()
  @ApiProperty({ example: 'MNF001' })
  manufacturerCode?: string;

  @Expose()
  @ApiProperty({ example: 100 })
  allowedDealersNumber?: number;

  @Expose()
  @ApiProperty({
    example: SubscriptionTypeEnum.YEARLY,
    enum: SubscriptionTypeEnum,
  })
  subscriptionType?: SubscriptionTypeEnum;

  @Expose()
  @ApiProperty({ example: '2026-01-01T00:00:00.000Z' })
  startDate?: Date;

  @Expose()
  @ApiProperty({ example: '2026-12-31T23:59:59.999Z' })
  endDate?: Date;

  @Expose()
  @ApiProperty({ example: 'INV001' })
  invoiceNumber?: string;

  @Expose()
  @ApiProperty({ example: false })
  isVerified?: boolean;

  @Expose()
  @ApiProperty({ example: '2026-01-01T00:00:00.000Z' })
  invoiceDate?: Date;

  @Expose()
  @ApiProperty({
    example: {
      orderEntryAccess: true,
      orderReportAccess: true,
      outstandingReportAccess: true,
      ledgerReportAccess: true,
      complaintManagementAccess: true,
      chatbotAccess: true,
    },
  })
  subscriptionPermissions?: SubscriptionPermissions;

  @Expose()
  @ApiProperty({ example: true })
  isActive?: boolean;

  @Expose()
  @ApiProperty({ example: 'ADMIN NAME' })
  createdBy?: string;

  @Expose()
  @ApiPropertyOptional({ example: null })
  updatedBy?: string | null;

  @Expose()
  @ApiProperty({ example: '2026-01-02T04:34:12.009Z' })
  createdAt: Date;

  @Expose()
  @ApiProperty({ example: '2026-01-02T04:34:12.009Z' })
  updatedAt: Date;
}
