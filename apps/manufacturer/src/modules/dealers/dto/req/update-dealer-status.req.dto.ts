import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { DealerStatusEnum } from '@shareable/enum';
import { Expose } from 'class-transformer';

export class UpdateDealerStatusReqDto {
  @Expose()
  @ApiProperty({
    description: 'New status for the dealer',
    enum: DealerStatusEnum,
    example: DealerStatusEnum.APPROVED,
  })
  @IsEnum(DealerStatusEnum)
  @IsNotEmpty()
  status: DealerStatusEnum;

  @Expose()
  @ApiPropertyOptional({
    description: 'Reason for rejection (required if status is REJECTED)',
    example: 'Incomplete documentation',
  })
  @IsOptional()
  @IsString()
  rejectionReason?: string;

  @Expose()
  @ApiPropertyOptional({
    description:
      'Set to true to confirm rejection/blacklisting when the dealer is associated with subscriptions',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  confirm?: boolean;
}
