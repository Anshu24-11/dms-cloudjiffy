import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class DealerResendSetupTokenReqDto {
  @ApiProperty({
    example: 'dealer@test.com',
    description: 'Registered dealer email address',
  })
  @Transform(({ value }) => (value ? value?.toLowerCase() : value))
  @IsEmail()
  @IsString()
  @IsNotEmpty()
  email: string;
}
