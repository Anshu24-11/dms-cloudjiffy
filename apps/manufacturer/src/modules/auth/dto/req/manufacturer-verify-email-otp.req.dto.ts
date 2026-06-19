import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';
import { Transform } from 'class-transformer';

export class ManufacturerVerifyEmailOtpReqDto {
  @ApiProperty({
    example: 'manufacturer@test.com',
    description: 'Registered manufacturer email address',
  })
  @Transform(({ value }) => (value ? value?.toLowerCase() : value))
  @IsEmail()
  @IsString()
  @IsNotEmpty()
  email: string;
  @ApiProperty({
    example: '123456',
    description: 'OTP sent to email',
  })
  @IsString()
  @IsNotEmpty()
  @Length(6, 6, { message: 'OTP must be 6 digits.' })
  otp: string;
}
