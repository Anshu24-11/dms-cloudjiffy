import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

class DealerVerifyOtpDealerDto {
  @ApiPropertyOptional({ example: 'D00001' })
  @Expose()
  dealerCode?: string;

  @ApiPropertyOptional({ example: 'Dealer Name' })
  @Expose()
  dealerName?: string;

  @ApiPropertyOptional({ example: 'dealer@example.com' })
  @Expose()
  email?: string;

  @ApiPropertyOptional({ example: true })
  @Expose()
  isActive?: boolean;
}

export class DealerVerifyOtpResDto {
  @ApiPropertyOptional({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT access token',
  })
  @Expose()
  accessToken?: string;

  @ApiPropertyOptional({
    example: 'Dealer',
    description: 'Role of the authenticated user',
  })
  @Expose()
  role?: string;

  @ApiPropertyOptional({ type: DealerVerifyOtpDealerDto })
  @Expose()
  @Type(() => DealerVerifyOtpDealerDto)
  dealer?: DealerVerifyOtpDealerDto;

  @Expose()
  @ApiPropertyOptional({ example: true })
  requiresSetup?: boolean;

  @Expose()
  @ApiPropertyOptional({ example: false })
  isEmailVerified?: boolean;

  @Expose()
  @ApiPropertyOptional({ example: false })
  isPasswordChanged?: boolean;
}
