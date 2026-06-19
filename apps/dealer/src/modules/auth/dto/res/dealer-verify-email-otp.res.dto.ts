import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { RoleEnum } from '@shareable/enum';

class DealerVerifyEmailOtpDealerDto {
  @ApiPropertyOptional({ example: 'D00001' })
  @Expose()
  dealerCode?: string;

  @ApiPropertyOptional({ example: 'Dealer Name' })
  @Expose()
  dealerName?: string;

  @ApiPropertyOptional({ example: 'dealer@test.com' })
  @Expose()
  email?: string;

  @ApiPropertyOptional({ example: '9876543210' })
  @Expose()
  mobileNumber?: string;

  @ApiPropertyOptional({ example: true })
  @Expose()
  isActive?: boolean;
}

export class DealerVerifyEmailOtpResDto {
  @ApiPropertyOptional({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description:
      'JWT access token (present only when password was already changed)',
  })
  @Expose()
  accessToken?: string;

  @ApiPropertyOptional({
    example: 'eyJhbGciOiJIUzI1NiIs...',
    description:
      'Setup token for first-time password change (present only for first-time setup)',
  })
  @Expose()
  setupToken?: string;

  @Expose()
  @ApiPropertyOptional({ example: true })
  requiresSetup?: boolean;

  @Expose()
  @ApiPropertyOptional({ example: false })
  isEmailVerified?: boolean;

  @Expose()
  @ApiPropertyOptional({ example: false })
  isPasswordChanged?: boolean;

  @Expose()
  @ApiPropertyOptional({ example: RoleEnum.Dealer })
  role?: RoleEnum;

  @Expose()
  @ApiPropertyOptional({ type: DealerVerifyEmailOtpDealerDto })
  @Type(() => DealerVerifyEmailOtpDealerDto)
  dealer?: DealerVerifyEmailOtpDealerDto;
}
