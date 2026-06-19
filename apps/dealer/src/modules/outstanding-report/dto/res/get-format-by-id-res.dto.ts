import { ApiProperty } from '@nestjs/swagger';
import { CreateFormatResDto } from './create-format-res.dto';
import { Expose } from 'class-transformer';

export class GetFormatByIdResDto extends CreateFormatResDto {
  @ApiProperty({ description: 'Updated by', example: 'Rahul Patel' })
  @Expose()
  updatedBy: string;

  @ApiProperty({ description: 'Updated at', example: new Date() })
  @Expose()
  updatedAt: Date;
}
