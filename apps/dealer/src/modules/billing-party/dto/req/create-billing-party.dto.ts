import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Matches,
} from 'class-validator';

export class CreateBillingPartyDto {
  @ApiProperty({ example: 'John Doe Enterprise', required: true })
  @Transform(({ value }) => (value ? value.trim() : value))
  @IsNotEmpty()
  @IsString()
  @Length(1, 150)
  partyName: string;

  @ApiProperty({ example: '22AAAAA0000A1Z5', required: false })
  @Transform(({ value }) => (value ? value.toUpperCase().trim() : value))
  @IsOptional()
  @IsString()
  gstNumber?: string | null;

  @ApiProperty({ example: '9876543210', required: true })
  @IsOptional()
  @IsString()
  @Matches(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' })
  mobileNumber: string;

  @ApiProperty({ example: '123, Main Street, New Delhi', required: true })
  @IsOptional()
  @IsString()
  @Length(1, 250)
  address: string;

  @ApiProperty({ example: 'john@example.com', required: true })
  @Transform(({ value }) => (value ? value?.toLowerCase() : value))
  @IsOptional()
  @IsEmail()
  @Length(5, 50)
  email: string;
}
