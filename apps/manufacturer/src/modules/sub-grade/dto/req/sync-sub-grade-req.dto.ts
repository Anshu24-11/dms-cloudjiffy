import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class SubGradeDataDto {
  @ApiProperty({
    example: 1,
    description: 'Sub-grade code (DB Column: SUB_GCOD)',
  })
  @IsNumber()
  @IsNotEmpty()
  SUB_GCOD: number;

  @ApiProperty({
    example: 'A1',
    description: 'Sub-grade name (DB Column: GRD_NAME)',
  })
  @MaxLength(10)
  @IsString()
  @IsNotEmpty()
  GRD_NAME: string;

  @ApiProperty({
    example: 'GRD001',
    description: 'Grade code (DB Column: GRD_CODE)',
    required: false,
  })
  @MaxLength(15)
  @IsString()
  @IsOptional()
  GRD_CODE?: string;

  @ApiProperty({
    example: 10.5,
    description: 'Start weight (DB Column: GRD_STWT)',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  GRD_STWT?: number;

  @ApiProperty({
    example: 20.5,
    description: 'End weight (DB Column: GRD_ENWT)',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  GRD_ENWT?: number;

  @ApiProperty({
    example: 5.0,
    description: 'Rate difference (DB Column: RAT_DIFF)',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  RAT_DIFF?: number;

  @ApiProperty({
    example: 1,
    description: 'Display index (DB Column: IDX_DISP)',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  IDX_DISP?: number;
}

export class SyncSubGradeReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'SUB_GRAD', description: 'Table name (SUB_GRAD)' })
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
    type: [SubGradeDataDto],
    description: 'Array of sub-grade data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SubGradeDataDto)
  data: SubGradeDataDto[];
}
