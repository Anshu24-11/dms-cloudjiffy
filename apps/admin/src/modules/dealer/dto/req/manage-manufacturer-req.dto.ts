import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString } from 'class-validator';

export class ManageManufacturerReqDto {
  @ApiProperty({
    description: 'Array of manufacturer codes to assign to dealer',
    type: [String],
    example: ['MNF001', 'MNF002'],
  })
  @IsArray()
  @IsString({ each: true })
  manufacturerCodes: string[];
}
