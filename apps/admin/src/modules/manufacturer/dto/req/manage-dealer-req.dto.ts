import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString } from 'class-validator';

export class ManageDealerReqDto {
  @ApiProperty({
    description: 'Array of dealer codes to assign to manufacturer',
    type: [String],
    example: ['D00001', 'D00002'],
  })
  @IsArray()
  @IsString({ each: true })
  dealerCodes: string[];
}
