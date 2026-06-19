import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

class ManufacturerVerifyOtpManufacturerDto {
  @ApiPropertyOptional({ example: 'CMPM0001' })
  @Expose()
  manufacturerCode?: string;

  @ApiPropertyOptional({ example: 'Manufacturer Name' })
  @Expose()
  manufacturerName?: string;

  @ApiPropertyOptional({ example: 'manufacturer@example.com' })
  @Expose()
  email?: string;

  @ApiPropertyOptional({ example: true })
  @Expose()
  isActive?: boolean;
}

export class ManufacturerVerifyOtpResDto {
  @ApiPropertyOptional({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT access token',
  })
  @Expose()
  accessToken?: string;

  @ApiPropertyOptional({
    example: 'Manufacturer',
    description: 'Role of the authenticated user',
  })
  @Expose()
  role?: string;

  @ApiPropertyOptional({ type: ManufacturerVerifyOtpManufacturerDto })
  @Expose()
  @Type(() => ManufacturerVerifyOtpManufacturerDto)
  manufacturer?: ManufacturerVerifyOtpManufacturerDto;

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
