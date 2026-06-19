import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class DealerSendOtpReqDto {
  @ApiProperty({
    example: '9876543210',
    description: 'Registered dealer phone number',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[0-9]{10}$/, { message: 'Mobile number must be 10 digits.' })
  mobileNumber: string;
}
