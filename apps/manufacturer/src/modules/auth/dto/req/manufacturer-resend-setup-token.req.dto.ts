import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class ManufacturerResendSetupTokenReqDto {
  @ApiProperty({
    example: 'manufacturer@test.com',
    description: 'Registered manufacturer email address',
  })
  @Transform(({ value }) => (value ? value?.toLowerCase() : value))
  @IsEmail()
  @IsString()
  @IsNotEmpty()
  email: string;
}
