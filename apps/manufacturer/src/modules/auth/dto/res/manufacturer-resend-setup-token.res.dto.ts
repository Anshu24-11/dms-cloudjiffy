import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class ManufacturerResendSetupTokenResDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIs...',
    description: 'New setup token for first-time password change',
  })
  @Expose()
  setupToken: string;
}
