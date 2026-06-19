import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { RoleEnum } from '@shareable/enum';

export class DealerDto {
  @Expose()
  @ApiPropertyOptional({ example: 'DLR001' })
  dealerCode?: string;

  @Expose()
  @ApiPropertyOptional({ example: 'ABC Motors' })
  dealerName?: string;

  @Expose()
  @ApiPropertyOptional({ example: 'dealer@test.com' })
  email?: string;

  @Expose()
  @ApiPropertyOptional({ example: true })
  isActive?: boolean;

  @Expose()
  @ApiPropertyOptional({ example: '9876543210' })
  mobileNumber?: string;
}

export class DealerLoginResDto {
  @Expose()
  @ApiPropertyOptional({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  accessToken?: string;

  @Expose()
  @ApiPropertyOptional({ example: RoleEnum.Dealer })
  role?: RoleEnum;

  @Expose()
  @ApiPropertyOptional({ type: DealerDto })
  dealer?: DealerDto;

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
