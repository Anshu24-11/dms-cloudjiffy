import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { lookup as lookupMimeType } from 'mime-types';
import { posix as pathPosix } from 'path';
import { unlink } from 'fs/promises';
import * as unzipper from 'unzipper';
import pLimit from 'p-limit';
import { Logger } from '@shareable/logger';
import { AwsS3Service } from '@shareable/modules/aws-s3/aws-s3/aws-s3.service';

@Injectable()
export class DocumentS3UploadService {
  constructor(private readonly awsS3Service: AwsS3Service) {}

  async uploadZipArchive(
    file: Express.Multer.File,
    manufacturerCode: string,
  ): Promise<{ uploaded_files: string[]; record_count: number }> {
    try {
      const directory = await unzipper.Open.file(file.path);
      const entries = directory.files.filter((entry) => entry.type === 'File');
      const limit = pLimit(3);
      const uploadedFiles: string[] = [];

      await Promise.all(
        entries.map((entry) =>
          limit(async () => {
            const normalizedPath = this.normalizeEntryPath(entry.path);
            const objectKey = this.buildS3Key(manufacturerCode, normalizedPath);
            const contentType =
              lookupMimeType(entry.path) || 'application/octet-stream';

            const buffer = await entry.buffer();

            await this.awsS3Service.putObject({
              Key: objectKey,
              Body: buffer,
              ContentType: contentType,
              ContentLength: buffer.length,
            });
            uploadedFiles.push(objectKey);
          }),
        ),
      );

      return {
        record_count: uploadedFiles.length,
        uploaded_files: uploadedFiles,
      };
    } catch (error) {
      Logger.error(
        error?.message,
        error?.stack,
        'DocumentS3UploadService.uploadZipArchive',
      );
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new InternalServerErrorException(
        'Unable to extract ZIP file or upload contents to S3',
      );
    } finally {
      if (file?.path) {
        await unlink(file.path).catch((err) => {
          Logger.warn(
            `Failed to remove temp upload file ${file.path}: ${err?.message}`,
            err?.stack,
            'DocumentS3UploadService.uploadZipArchive',
          );
        });
      }
    }
  }

  private normalizeEntryPath(entryPath: string): string {
    const normalized = pathPosix.normalize(entryPath.replace(/\\/g, '/'));
    if (
      normalized.startsWith('..') ||
      normalized.includes('/../') ||
      normalized.includes('..\\') ||
      normalized === '' ||
      normalized.startsWith('/')
    ) {
      throw new BadRequestException('ZIP contains invalid entry paths');
    }

    return normalized.replace(/^\/+/, '');
  }

  private buildS3Key(manufacturerCode: string, normalizedPath: string): string {
    return this.awsS3Service.buildObjectKey(manufacturerCode, normalizedPath);
  }
}
