import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class DesignDataDto {
  @ApiProperty({
    example: 1,
    description: 'Design code (DB Column: DEG_CODE)',
  })
  @IsNumber()
  @IsNotEmpty()
  DEG_CODE: number;

  @ApiProperty({
    example: 'ABC Design',
    description: 'Design description (DB Column: DEG_DESC)',
  })
  @MaxLength(250)
  @IsString()
  @IsNotEmpty()
  DEG_DESC: string;

  @ApiProperty({
    example: 123,
    description: 'Design rate (DB Column: DEG_RATE)',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  DEG_RATE?: number;

  @ApiProperty({
    example: '2024-01-01',
    description: 'Last date (DB Column: LST_DATE)',
    required: false,
  })
  @IsDateString()
  @IsOptional()
  LST_DATE?: string;
}

export class SyncDesignReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'DEG_MAST', description: 'Table name (DEG_MAST)' })
  @IsString()
  @IsNotEmpty()
  table_name: string;

  @ApiProperty({
    example: 'SR0001',
    description: 'Manufacturer code (DB Column: MNF_CODE)',
  })
  @IsString()
  @IsNotEmpty()
  cloud_code: string;

  @ApiProperty({
    type: [DesignDataDto],
    description: 'Array of design data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DesignDataDto)
  data: DesignDataDto[];
}
