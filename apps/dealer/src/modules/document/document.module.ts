import { Module } from '@nestjs/common';
import { DocumentController } from './document.controller';
import { DocumentService } from './document.service';
import { AwsS3Module } from '@shareable/modules/aws-s3/aws-s3/aws-s3.module';

@Module({
  imports: [AwsS3Module],
  controllers: [DocumentController],
  providers: [DocumentService],
})
export class DocumentModule {}
