import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UploadedFile,
  UseFilters,
  UseGuards,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import { DocumentService } from './document.service';
import {
  ApiHeader,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiUnauthorizedResponse,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { SyncExceptionFilter } from '@shareable/exception';
import { SyncApiKeyGuard } from '@shareable/auth';
import { SyncDocumentResDto } from './dto/res/sync-document-res.dto';
import { SyncDocumentReqDto } from './dto/req';
import { UploadZipResDto } from './dto/res';
import * as multer from 'multer';
import { FileInterceptor } from '@nestjs/platform-express';
import { existsSync, mkdirSync } from 'fs';
import { unlink } from 'fs/promises';
import { join } from 'path';
import { Logger } from '@shareable/logger';

const MAX_ZIP_UPLOAD_SIZE = 100 * 1024 * 1024;
const UPLOAD_TEMP_DIR = join(process.cwd(), 'temp', 'zip-uploads');

const zipFileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  callback: CallableFunction,
) => {
  const allowedTypes = [
    'application/zip',
    'application/x-zip-compressed',
    'multipart/x-zip',
  ];
  const isZip =
    allowedTypes.includes(file.mimetype) ||
    file.originalname?.toLowerCase().endsWith('.zip');

  if (!isZip) {
    return callback(
      new BadRequestException('Only ZIP files are allowed'),
      false,
    );
  }
  return callback(null, true);
};

async function removeZipTempUpload(path: string | undefined): Promise<void> {
  if (!path) return;
  await unlink(path).catch((err: NodeJS.ErrnoException) => {
    if (err?.code === 'ENOENT') return;
    Logger.warn(
      `Failed to remove temp upload file ${path}: ${err?.message}`,
      err?.stack,
      'DocumentController.removeZipTempUpload',
    );
  });
}

@ApiTags('Document')
@Controller('document')
export class DocumentController {
  constructor(private readonly documentService: DocumentService) {}

  @Post('sync')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter({ identifierField: 'TRN_CODE' }))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync Document data from manufacturer' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiOkResponse({
    type: SyncDocumentResDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Manufacturer not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  async syncDocuments(
    @Body() dto: SyncDocumentReqDto,
  ): Promise<SyncDocumentResDto> {
    return this.documentService.syncDocuments(dto);
  }

  @Post('/upload-zip')
  @UseGuards(SyncApiKeyGuard)
  @UseFilters(new SyncExceptionFilter())
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Upload ZIP archive and store contents in S3' })
  @ApiHeader({
    name: 'x-api-key',
    description: 'API key for sync authentication',
    required: true,
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or missing API key',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description:
            'ZIP file named as {manufacturerCode}.zip (e.g., CMPM0001.zip)',
        },
      },
      required: ['file'],
    },
  })
  @ApiOkResponse({
    type: UploadZipResDto,
    description: 'ZIP uploaded successfully',
  })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: multer.diskStorage({
        destination: (_req, _file, cb) => {
          if (!existsSync(UPLOAD_TEMP_DIR)) {
            mkdirSync(UPLOAD_TEMP_DIR, { recursive: true });
          }
          cb(null, UPLOAD_TEMP_DIR);
        },
        filename: (_req, file, cb) => {
          cb(null, `${Date.now()}-${file.originalname}`);
        },
      }),
      limits: {
        fileSize: MAX_ZIP_UPLOAD_SIZE,
      },
      fileFilter: zipFileFilter,
    }),
  )
  async uploadZip(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<UploadZipResDto> {
    if (!file) {
      return {
        status: 0,
        data: '',
        error: 'File is required',
        errors: [
          {
            field: 'file',
            message: 'File is required',
          },
        ],
      };
    }
    const originalName = file.originalname ?? '';
    if (!originalName.toLowerCase().endsWith('.zip')) {
      await removeZipTempUpload(file.path);
      return {
        status: 0,
        data: '',
        error: 'File must have a .zip extension',
        errors: [
          {
            field: 'file',
            message: 'File must have a .zip extension',
          },
        ],
      };
    }
    const manufacturerCode = originalName.replace(/\.zip$/i, '');
    if (!manufacturerCode) {
      await removeZipTempUpload(file.path);
      return {
        status: 0,
        data: '',
        error:
          'ZIP file must be named as {manufacturerCode}.zip (e.g., CMPM0001.zip)',
        errors: [
          {
            field: 'file',
            message:
              'ZIP file must be named as {manufacturerCode}.zip (e.g., CMPM0001.zip)',
          },
        ],
      };
    }

    return await this.documentService.uploadZipToS3(manufacturerCode, file);
  }
}
