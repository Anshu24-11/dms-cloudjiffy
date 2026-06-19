import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ManufacturerService } from './manufacturer.service';
import { ManufacturerResDto } from './dto/res';
import { Response } from '@shareable/response.interceptor';
import { JwtGuard } from '@shareable/auth';
import { AuthRequest } from '@shareable/interface';
import { CreateDealerRequestDto } from './dto/req';
import { EmptyResDto } from '@shareable/dto';

@ApiBearerAuth()
@UseGuards(JwtGuard)
@ApiTags('Manufacturer')
@Controller('manufacturer')
export class ManufacturerController {
  constructor(private readonly manufacturerService: ManufacturerService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List all manufacturers',
    description:
      'Get a list of all active manufacturers with dealer-requested status and dealer permission',
  })
  @ApiOkResponse({
    description: 'List of manufacturers fetched successfully',
    type: [ManufacturerResDto],
  })
  @ApiResponse({
    status: 200,
    description: 'List of manufacturers',
  })
  @Response(ManufacturerResDto, 'List of manufacturers fetched successfully')
  async findAll(@Req() req: AuthRequest): Promise<ManufacturerResDto[]> {
    return this.manufacturerService.findAll(req.user?.id?.toString());
  }

  @Post('request-authorization')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Create a dealer authorization request',
    description: 'Create a new request for authorization from a manufacturer',
  })
  @ApiOkResponse({
    description: 'Authorization request created successfully',
  })
  @Response(EmptyResDto, 'Authorization request created successfully')
  async createRequest(
    @Req() req: AuthRequest,
    @Body() dto: CreateDealerRequestDto,
  ) {
    return this.manufacturerService.createRequest(
      req.user?.id?.toString(),
      dto,
    );
  }
}
