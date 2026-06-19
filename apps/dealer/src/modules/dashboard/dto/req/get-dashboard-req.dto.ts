import { IsString, Matches, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GetDealerDashboardReqDto {
  @ApiProperty({
    description: 'Date in DD-MM-YYYY format',
    example: '24-03-2026',
  })
  @IsString()
  @IsOptional()
  @Matches(/^\d{2}-\d{2}-\d{4}$/, {
    message: 'date must be in DD-MM-YYYY format',
  })
  date: string;
}
