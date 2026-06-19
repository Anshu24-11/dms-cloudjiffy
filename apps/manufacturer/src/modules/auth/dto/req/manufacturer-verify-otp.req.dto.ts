import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length, Matches } from 'class-validator';

export class ManufacturerVerifyOtpReqDto {
  @ApiProperty({
    example: '9876543210',
    description: 'Registered manufacturer phone number',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[0-9]{10}$/, { message: 'Mobile number must be 10 digits.' })
  mobileNumber: string;

  @ApiProperty({
    example: '123456',
    description: 'Generated OTP',
  })
  @IsString()
  @IsNotEmpty()
  @Length(6, 6, { message: 'OTP must be 6 digits.' })
  otp: string;
}
