import { Expose } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SubscriptionPermissions } from '@shareable/interface';

export class ManufacturerResDto {
  @Expose()
  @ApiProperty({ example: 'DE0001' })
  manufacturerCode: string;

  @Expose()
  @ApiProperty({ example: 'ABC Manufacturers' })
  manufacturerName: string;

  @Expose()
  @ApiProperty({ example: '6541236987598741236' })
  gstNumber: string | null;

  @Expose()
  @ApiPropertyOptional({ example: '123 Main Street' })
  address?: string;

  @Expose()
  @ApiProperty({ example: 'open' })
  requestedStatus: string | null;

  @Expose()
  @ApiPropertyOptional({
    example: {
      orderEntryAccess: false,
      orderReportAccess: false,
      outstandingReportAccess: false,
      ledgerReportAccess: false,
      complaintManagementAccess: false,
      chatbotAccess: false,
    },
  })
  permissions?: SubscriptionPermissions;
}
