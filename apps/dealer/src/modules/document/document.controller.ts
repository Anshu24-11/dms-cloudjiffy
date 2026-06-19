import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { JwtGuard } from '@shareable/auth';
import { DocumentService } from './document.service';
import { AuthRequest } from '@shareable/interface';
import {
  GetDocumentDownloadUrlResDto,
  GetDocumentFiltersResDto,
  GetDocumentListResDto,
} from './dto/res';
import { Response } from '@shareable/response.interceptor';
import { GetDocumentListReqDto } from './dto/req';

@UseGuards(JwtGuard)
@ApiBearerAuth()
@ApiTags('Document')
@ApiParam({
  name: 'manufacturerCode',
  description: 'Manufacturer code of the dealer',
  example: 'CMPM0001',
  type: String,
})
@Controller('/:manufacturerCode/document')
export class DocumentController {
  constructor(private readonly documentService: DocumentService) {}

  @Get('/filters')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get filter for document list' })
  @Response(GetDocumentFiltersResDto, 'Filter data fetched successfully')
  @ApiOkResponse({
    type: GetDocumentFiltersResDto,
    description: 'Filters fetched successfully',
  })
  async getDocumentListFilter(
    @Req() req: AuthRequest,
    @Param('manufacturerCode') manufacturerCode: string,
  ): Promise<GetDocumentFiltersResDto> {
    return this.documentService.getDocumentListFilter(req, manufacturerCode);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Get document list with features like search, filter and pagination',
  })
  @ApiOkResponse({
    type: GetDocumentListResDto,
    description: 'Document list fetched successfully',
  })
  async getList(
    @Req() req: AuthRequest,
    @Param('manufacturerCode') manufacturerCode: string,
    @Query() query: GetDocumentListReqDto,
  ): Promise<GetDocumentListResDto> {
    return this.documentService.getDocumentList(req, manufacturerCode, query);
  }

  @Get('/:documentId/download-url')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Generate pre-signed download URL for document' })
  @ApiParam({
    name: 'documentId',
    description: 'Document ID to generate the pre-signed URL for',
    example: 'CMPM0001_C001_01_T0000000000001',
    type: String,
  })
  @Response(
    GetDocumentDownloadUrlResDto,
    'Document download URL generated successfully',
  )
  @ApiOkResponse({
    type: GetDocumentDownloadUrlResDto,
    description: 'Document download URL generated successfully',
  })
  async getDocumentDownloadUrl(
    @Req() req: AuthRequest,
    @Param('manufacturerCode') manufacturerCode: string,
    @Param('documentId') documentId: string,
  ): Promise<GetDocumentDownloadUrlResDto> {
    return this.documentService.getDocumentDownloadUrl(
      req,
      manufacturerCode,
      documentId,
    );
  }
}
