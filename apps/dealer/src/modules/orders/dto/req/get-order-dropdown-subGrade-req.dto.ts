import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';
import { ManufacturerCodeDto } from './get-order-manufacturer-code.dto';

export class GetDropDownSubGradeDto extends ManufacturerCodeDto {
  @ApiProperty({ description: 'Grade Code', type: String })
  @IsString()
  @IsNotEmpty()
  gradeCode: string;
}
