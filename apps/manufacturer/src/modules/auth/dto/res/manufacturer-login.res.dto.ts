import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { RoleEnum } from '@shareable/enum';

export class ManufacturerDto {
  @Expose()
  @ApiPropertyOptional({ example: 'MNF001' })
  manufacturerCode?: string;

  @Expose()
  @ApiPropertyOptional({ example: 'Honda' })
  manufacturerName?: string;

  @Expose()
  @ApiPropertyOptional({ example: 'manufacturer@test.com' })
  email?: string;

  @Expose()
  @ApiPropertyOptional({ example: true })
  isActive?: boolean;

  @Expose()
  @ApiPropertyOptional({ example: '9876543210' })
  mobileNumber?: string;
}

export class ManufacturerLoginResDto {
  @Expose()
  @ApiPropertyOptional({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  accessToken?: string;

  @Expose()
  @ApiPropertyOptional({ example: RoleEnum.Manufacturer })
  role?: RoleEnum;

  @Expose()
  @ApiPropertyOptional({ type: ManufacturerDto })
  manufacturer?: ManufacturerDto;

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
