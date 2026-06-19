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
  @ApiProperty({ description: 'Dealer name' })
  @Transform(({ value }) => (value ? value?.toLowerCase() : value))
  @IsNotEmpty()
  @IsString()
  dealerName: string;

  @ApiPropertyOptional({
    description:
      'Manufacturer code (optional) provide while creating dealer for a specific manufacturer in manufacturer management details page',
  })
  @IsString()
  @IsOptional()
  manufacturerCode?: string;

  @ApiPropertyOptional({ description: 'Dealer GST Number (unique)' })
  @Transform(({ value }) => (value ? value?.toUpperCase().trim() : value))
  @IsOptional()
  @IsString()
  gstNumber?: string | null;

  @ApiPropertyOptional({ description: 'Dealer address' })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ description: 'Mobile number (unique)' })
  @Matches(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' })
  @IsNotEmpty()
  @IsString()
  mobileNumber: string;

  @ApiPropertyOptional({ description: 'Contact person name' })
  @Transform(({ value }) => (value ? value?.toLowerCase() : value))
  @IsOptional()
  @IsString()
  contactPerson?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsOptional()
  @IsString()
  whatsappNumber?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 2' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsOptional()
  @IsString()
  whatsappNumber2?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 3' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsOptional()
  @IsString()
  whatsappNumber3?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 4' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsOptional()
  @IsString()
  whatsappNumber4?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 5' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsOptional()
  @IsString()
  whatsappNumber5?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 6' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsOptional()
  @IsString()
  whatsappNumber6?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 7' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsOptional()
  @IsString()
  whatsappNumber7?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 8' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsOptional()
  @IsString()
  whatsappNumber8?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 9' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsOptional()
  @IsString()
  whatsappNumber9?: string;

  @ApiPropertyOptional({ description: 'WhatsApp number 10' })
  @Matches(/^\d{10}$/, { message: 'WhatsApp number must be exactly 10 digits' })
  @IsOptional()
  @IsString()
  whatsappNumber10?: string;

  @ApiProperty({ description: 'Email address (unique)' })
  @Transform(({ value }) => (value ? value?.toLowerCase() : value))
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ description: 'Password (min 6 characters)' })
  @MinLength(6)
  @IsString()
  @IsNotEmpty()
  password: string;

  @ApiPropertyOptional({ description: 'Is Active status', default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean = true;
}
