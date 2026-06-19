import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CloseComplaintDto {
  @ApiPropertyOptional({
    description: 'Closing remark',
    example: 'Issue resolved',
  })
  @IsOptional()
  @IsString()
  closingRemark?: string;
}
