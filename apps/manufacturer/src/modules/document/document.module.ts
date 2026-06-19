import { Module } from '@nestjs/common';
import { DocumentController } from './document.controller';
import { DocumentService } from './document.service';
import { DocumentS3UploadService } from './document-s3-upload.service';
import { AwsS3Module } from '@shareable/modules/aws-s3/aws-s3/aws-s3.module';

@Module({
  imports: [AwsS3Module],
  controllers: [DocumentController],
  providers: [DocumentService, DocumentS3UploadService],
})
export class DocumentModule {}
