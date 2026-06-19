import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class AddRequestApprovalDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsNumber()
  billingPartyId: number;

  @ApiProperty({ example: 'MNF001' })
  @IsNotEmpty()
  @IsString()
  manufacturerCode: string;
}
