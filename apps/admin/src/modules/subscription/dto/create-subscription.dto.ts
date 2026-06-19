import { ApiProperty } from '@nestjs/swagger';
import { SubscriptionTypeEnum } from '@shareable/enum';
import { SubscriptionPermissions } from '@shareable/interface';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsEnum,
  IsDate,
  IsObject,
  IsArray,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateSubscriptionDto {
  @ApiProperty({ description: 'Manufacturer code', example: 'MNF001' })
  @IsString()
  @IsNotEmpty()
  manufacturerCode: string;

  @ApiProperty({ description: 'Allowed dealers number', example: 100 })
  @IsNumber()
  @IsNotEmpty()
  allowedDealersNumber: number;

  @ApiProperty({
    description: 'Subscription type',
    example: SubscriptionTypeEnum.YEARLY,
  })
  @IsEnum(SubscriptionTypeEnum)
  @IsNotEmpty()
  subscriptionType: SubscriptionTypeEnum;

  @ApiProperty({ description: 'Start date', example: '2026-01-01' })
  @IsDate()
  @Type(() => Date)
  @IsNotEmpty()
  startDate: Date;

  @ApiProperty({ description: 'End date', example: '2026-01-01' })
  @IsDate()
  @Type(() => Date)
  @IsNotEmpty()
  endDate: Date;

  @ApiProperty({ description: 'Invoice number', example: 'INV001' })
  @IsString()
  @IsNotEmpty()
  invoiceNumber: string;

  @ApiProperty({ description: 'Invoice date', example: '2026-01-01' })
  @IsDate()
  @Type(() => Date)
  @IsNotEmpty()
  invoiceDate: Date;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  dealerCodes: string[];

  @ApiProperty({
    description: 'Subscription permissions',
    example: {
      orderEntryAccess: true,
      orderReportAccess: true,
      outstandingReportAccess: true,
      ledgerReportAccess: true,
      complaintManagementAccess: true,
      chatbotAccess: true,
    },
  })
  @IsObject()
  @IsNotEmpty()
  subscriptionPermissions: SubscriptionPermissions;
}
