import { ApiProperty } from '@nestjs/swagger';
import { SubscriptionPermissions } from '@shareable/interface';
import { Expose } from 'class-transformer';

export class UpdateDealerPermissionResDto {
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
    description: 'Updated permissions for the dealer',
  })
  permissions: SubscriptionPermissions;
}
