import { ApiProperty } from '@nestjs/swagger';
import { MetaDto } from '@shareable/dto';
import { Expose } from 'class-transformer';

export class CompanyResDto {
  @Expose()
  @ApiProperty({ description: 'Company name' })
  companyName: string;

  @Expose()
  @ApiProperty({ description: 'Office address' })
  officeAddress: string;

  @Expose()
  @ApiProperty({ description: 'Factory address' })
  factoryAddress: string;

  @Expose()
  @ApiProperty({ description: 'Office phone' })
  officePhone: string;

  @Expose()
  @ApiProperty({ description: 'GST number' })
  gstNumber: string;

  @Expose()
  @ApiProperty({ description: 'Email' })
  email: string;
}

export class CompanyListResDto {
  @Expose()
  @ApiProperty({ description: 'Is error', example: false })
  isError: boolean;

  @Expose()
  @ApiProperty({
    description: 'Message',
    example: 'List of companies fetched successfully',
  })
  message: string;

  @Expose()
  @ApiProperty({
    description: 'List of companies',
    type: [CompanyResDto],
  })
  data: CompanyResDto[];

  @Expose()
  @ApiProperty({
    type: MetaDto,
  })
  meta: MetaDto;
}
