import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsNumber,
  IsString,
  Matches,
} from 'class-validator';

export class GetSingleBillingPartyResDto {
  @Expose()
  @ApiProperty({ example: 1 })
  @IsNumber()
  id: number;

  @Expose()
  @ApiProperty({ example: 'ABC Party' })
  @IsString()
  partyName: string;

  @Expose()
  @ApiProperty({ example: 'GST0496Z01' })
  @IsString()
  gstNumber: string | null;

  @Expose()
  @ApiProperty({ example: '123 Main St, City, State' })
  @IsString()
  address: string;

  @Expose()
  @IsString()
  @ApiProperty({ example: '9876543210' })
  @Matches(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' })
  mobileNumber: string;

  @Expose()
  @ApiProperty({ example: 'abc@example.com' })
  @Transform(({ value }) => (value ? value?.toLowerCase() : value))
  @IsEmail()
  email: string;

  @Expose()
  @ApiProperty({ example: true })
  @IsBoolean()
  isActive: boolean;

  @Expose()
  @ApiProperty({ example: '2024-01-01T00:00:00Z' })
  createdAt: Date;

  @Expose()
  @ApiProperty({ example: '2024-01-01T00:00:00Z' })
  updatedAt: Date;
}
