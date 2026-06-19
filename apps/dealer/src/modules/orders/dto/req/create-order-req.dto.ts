import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  IsOptional,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({
    description: 'Manufacturer Code',
    example: 'CMPM0001',
  })
  @IsString()
  @IsNotEmpty()
  manufacturerCode: string;

  @ApiProperty({
    description: 'Billing Party ID',
    example: 101,
  })
  @Type(() => Number)
  @IsInt()
  billingPartyId: number;

  @ApiProperty({
    description: 'Item Code',
    example: 'IT001',
  })
  @IsString()
  @IsNotEmpty()
  itemCode: string;

  @ApiProperty({
    description: 'Sub Grade Code',
    example: 1,
  })
  @Type(() => Number)
  @IsInt()
  subGradeCode: number;

  @ApiProperty({
    description: 'Number of box pieces',
    example: 10,
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  boxPieces: number;

  @ApiProperty({
    description: 'Item Quantity',
    example: 120.5,
  })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  itemQuantity: number;

  @ApiProperty({
    description: 'Cops Pieces',
    example: 20,
  })
  @Type(() => Number)
  @IsInt()
  @Min(0)
  copsPieces: number;

  @ApiProperty({
    description: 'Item Rate',
    example: 150.75,
  })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  rate: number;

  @ApiProperty({
    description: 'Order Remark',
    example: 'Urgent delivery required',
  })
  @IsString()
  orderRemark: string;

  @ApiProperty({
    description: 'Lot number of the item',
    example: 'LOT-00013',
  })
  @IsString()
  @IsNotEmpty()
  lotNumber: string;

  @ApiProperty({
    description: 'Grade code of the item',
    example: 'GCMP13',
  })
  @IsString()
  @IsNotEmpty()
  itemGrade: string;

  // Optional Fields as per Schema
  @ApiPropertyOptional({
    description: 'Order Reference Number',
    example: 'REF-1001',
  })
  @IsOptional()
  @IsString()
  orderRefNumber?: string;

  @ApiPropertyOptional({
    description: 'Party Group Code',
    example: 'GRP001',
  })
  @IsOptional()
  @IsString()
  groupCode?: string;

  @ApiPropertyOptional({
    description: 'Party Code',
    example: 'PRT001',
  })
  @IsOptional()
  @IsString()
  partyCode?: string;

  @ApiPropertyOptional({
    description: 'Age Percentage',
    example: 5.5,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  agePercentage?: number;

  @ApiPropertyOptional({
    description: 'Item Design',
    example: 'Striped',
  })
  @IsOptional()
  @IsString()
  itemDesign?: string;

  @ApiPropertyOptional({
    description: 'Item Color',
    example: 'Blue',
  })
  @IsOptional()
  @IsString()
  itemColor?: string;

  @ApiPropertyOptional({
    description: 'Shade Name',
    example: 'Dark Blue',
  })
  @IsOptional()
  @IsString()
  shadeName?: string;

  @ApiPropertyOptional({
    description: 'Beam Ends',
    example: 8,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  beamEnds?: number;

  @ApiPropertyOptional({
    description: 'Beam Width',
    example: 45.5,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  beamWidth?: number;

  @ApiPropertyOptional({
    description: 'Beam Length',
    example: 120.0,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  beamLength?: number;
}
