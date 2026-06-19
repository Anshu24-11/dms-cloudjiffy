import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { RoleEnum } from '@shareable/enum';

class ManufacturerVerifyEmailOtpManufacturerDto {
  @ApiPropertyOptional({ example: 'MNF001' })
  @Expose()
  manufacturerCode?: string;

  @ApiPropertyOptional({ example: 'Honda' })
  @Expose()
  manufacturerName?: string;

  @ApiPropertyOptional({ example: 'manufacturer@test.com' })
  @Expose()
  email?: string;

  @ApiPropertyOptional({ example: '9876543210' })
  @Expose()
  mobileNumber?: string;

  @ApiPropertyOptional({ example: true })
  @Expose()
  isActive?: boolean;
}

export class ManufacturerVerifyEmailOtpResDto {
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

  @ApiPropertyOptional({ example: RoleEnum.Manufacturer })
  @Expose()
  role?: RoleEnum;

  @ApiPropertyOptional({ type: ManufacturerVerifyEmailOtpManufacturerDto })
  @Expose()
  @Type(() => ManufacturerVerifyEmailOtpManufacturerDto)
  manufacturer?: ManufacturerVerifyEmailOtpManufacturerDto;
}
