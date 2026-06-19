import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';

export class GradeDataDto {
  @ApiProperty({
    example: 'GRD001',
    description: 'Grade code (DB Column: GRD_CODE)',
  })
  @MaxLength(15)
  @IsString()
  @IsNotEmpty()
  GRD_CODE: string;

  @ApiProperty({
    example: 'Grade A',
    description: 'Grade name (DB Column: GRD_NAME)',
  })
  @MaxLength(20)
  @IsString()
  @IsNotEmpty()
  GRD_NAME: string;

  @ApiProperty({
    example: 1,
    description: 'Display index (DB Column: IDX_DISP)',
    required: false,
  })
  @IsInt()
  @IsOptional()
  IDX_DISP?: number;
}

export class SyncGradeReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'GRD_MAST', description: 'Table name (GRD_MAST)' })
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
    type: [GradeDataDto],
    description: 'Array of grade data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => GradeDataDto)
  data: GradeDataDto[];
}
