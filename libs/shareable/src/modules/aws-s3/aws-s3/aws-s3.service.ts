import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  GetObjectCommand,
  GetObjectCommandInput,
  HeadObjectCommand,
  HeadObjectCommandInput,
  PutObjectCommand,
  PutObjectCommandInput,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

@Injectable()
export class AwsS3Service {
  private readonly s3Client: S3Client;
  private readonly bucketName: string;
  private readonly keyPrefix: string;
  private readonly downloadUrlTtlSeconds: number;

  constructor(private readonly configService: ConfigService) {
    this.bucketName =
      this.configService.getOrThrow<string>('aws.s3.bucketName');
    this.keyPrefix = this.configService.getOrThrow<string>('aws.s3.keyPrefix');
    this.downloadUrlTtlSeconds = this.configService.getOrThrow<number>(
      'aws.s3.downloadUrlTtlSeconds',
    );

    this.s3Client = new S3Client({
      region: this.configService.getOrThrow<string>('aws.s3.region'),
      credentials: {
        accessKeyId:
          this.configService.getOrThrow<string>('aws.s3.accessKeyId'),
        secretAccessKey: this.configService.getOrThrow<string>(
          'aws.s3.secretAccessKey',
        ),
      },
    });
  }

  getBucketName(): string {
    return this.bucketName;
  }

  buildObjectKey(namespace: string, relativePath: string): string {
    const normalizedPath = relativePath.replace(/^\/+/, '');
    return [this.keyPrefix, namespace, normalizedPath]
      .filter(Boolean)
      .join('/');
  }

  async putObject(input: Omit<PutObjectCommandInput, 'Bucket'>): Promise<void> {
    await this.s3Client.send(
      new PutObjectCommand({
        Bucket: this.bucketName,
        ...input,
      }),
    );
  }

  async headObject(
    input: Omit<HeadObjectCommandInput, 'Bucket'>,
  ): Promise<void> {
    await this.s3Client.send(
      new HeadObjectCommand({
        Bucket: this.bucketName,
        ...input,
      }),
    );
  }

  async getSignedGetObjectUrl(
    input: Omit<GetObjectCommandInput, 'Bucket'>,
    expiresIn?: number,
  ): Promise<string> {
    return await getSignedUrl(
      this.s3Client,
      new GetObjectCommand({
        Bucket: this.bucketName,
        ...input,
      }),
      { expiresIn: expiresIn ?? this.downloadUrlTtlSeconds },
    );
  }
}
