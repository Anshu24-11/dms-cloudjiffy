import { ApiProperty } from '@nestjs/swagger';
import { SubscriptionPermissions } from '@shareable/interface';
import { Expose } from 'class-transformer';

export class DealerPermissionResDto {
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
    description:
      'Permissions showing which are editable (merged from all active subscriptions)',
  })
  editablePermissions: SubscriptionPermissions;

  @Expose()
  @ApiProperty({
    example: {
      orderEntryAccess: true,
      orderReportAccess: false,
      outstandingReportAccess: true,
      ledgerReportAccess: true,
      complaintManagementAccess: false,
      chatbotAccess: true,
    },
    description: 'Real permissions for the dealer from dealer permission table',
  })
  permissions: SubscriptionPermissions | Record<string, never>;
}
