import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class GetDocumentDownloadUrlResDto {
  @ApiProperty({
    example:
      'https://example-bucket.s3.eu-north-1.amazonaws.com/CMPM0001/document.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&...',
    description: 'Pre-signed S3 URL to download the requested document',
  })
  @Expose()
  downloadUrl: string;
}
