import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsObject } from 'class-validator';
import { SubscriptionPermissions } from '@shareable/interface';

export class UpdateDealerPermissionReqDto {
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
  @IsObject()
  @IsNotEmpty()
  permissions: SubscriptionPermissions;
}
