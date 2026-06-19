import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateDealerRequestDto {
  @ApiProperty({ example: 'MNF001' })
  @IsNotEmpty()
  @IsString()
  manufacturerCode: string;

  @ApiPropertyOptional({ example: 'I want to partner with you' })
  @IsOptional()
  @IsString()
  requestRemark?: string;
}
