import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  IsBoolean,
  Matches,
} from 'class-validator';

export class CreateDealerReqDto {
  @ApiProperty({ description: 'Manufacturer Code' })
  @IsString()
  @IsNotEmpty()
  manufacturerCode: string;

  @ApiProperty({ description: 'Dealer name' })
  @Transform(({ value }) => (value ? value?.toLowerCase() : value))
  @IsString()
  @IsNotEmpty()
  dealerName: string;

  @ApiPropertyOptional({ description: 'GST Number (unique)' })
  @Transform(({ value }) => (value ? value?.toUpperCase().trim() : value))
  @IsString()
  @IsOptional()
  gstNumber?: string | null;

  @ApiPropertyOptional({ description: 'Dealer address' })
  @IsString()
  @IsOptional()
  address?: string;

  @ApiProperty({ description: 'Mobile number (unique)' })
  @Matches(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' })
  @IsString()
  @IsNotEmpty()
  mobileNumber: string;

  @ApiPropertyOptional({ description: 'Contact person name' })
  @Transform(({ value }) => (value ? value?.toLowerCase() : value))
  @IsString()
  @IsOptional()
  contactPerson?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsString()
  @IsOptional()
  whatsappNumber?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 2' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsString()
  @IsOptional()
  whatsappNumber2?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 3' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsString()
  @IsOptional()
  whatsappNumber3?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 4' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsString()
  @IsOptional()
  whatsappNumber4?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 5' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsString()
  @IsOptional()
  whatsappNumber5?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 6' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsString()
  @IsOptional()
  whatsappNumber6?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 7' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsString()
  @IsOptional()
  whatsappNumber7?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 8' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsString()
  @IsOptional()
  whatsappNumber8?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 9' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsString()
  @IsOptional()
  whatsappNumber9?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 10' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsString()
  @IsOptional()
  whatsappNumber10?: string;

  @ApiProperty({ description: 'Email address (unique)' })
  @Transform(({ value }) => (value ? value?.toLowerCase() : value))
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ description: 'Password (min 6 characters)' })
  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  password: string;

  @ApiPropertyOptional({ description: 'Is Active status', default: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean = false;
}
