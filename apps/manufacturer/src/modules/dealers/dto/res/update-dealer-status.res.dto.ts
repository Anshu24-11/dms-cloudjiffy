import { Expose } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DealerStatusEnum } from '@shareable/enum';

export class UpdateDealerStatusResDto {
  @Expose()
  @ApiProperty({
    description: 'Updated dealer code',
    example: 'DLR0001',
  })
  dealerCode: string;

  @Expose()
  @ApiProperty({
    description: 'Updated status',
    enum: DealerStatusEnum,
    example: DealerStatusEnum.APPROVED,
  })
  status: DealerStatusEnum;

  @Expose()
  @ApiPropertyOptional({
    description: 'Whether the frontend must show a confirmation dialog',
    example: true,
  })
  confirmationRequired?: boolean;

  @Expose()
  @ApiPropertyOptional({
    description: 'Subscription codes the dealer is associated with',
    example: ['000376', '000377'],
  })
  subscriptionCodes?: string[];
}
