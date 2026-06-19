import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Logger } from '@shareable/logger';
import {
  ManufacturerRepository,
  OutstandingFormatRepository,
} from '@shareable/database/repository';
import { CreateOutstandingReportFormatDto, EditFormatReqDto } from './dto/req';
import {
  CreateFormatResDto,
  GetFormatByIdResDto,
  GetFormatDropdownResDto,
  UpdatedFormatResDto,
} from './dto/res';
import { Not } from 'typeorm';

@Injectable()
export class OutstandingReportService {
  constructor(
    private readonly outstandingReportRepository: OutstandingFormatRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
  ) {}
  // Validate manufacturer function
  private async validateManufacturer(manufacturerCode: string) {
    const validManufacturer = await this.manufacturerRepository.findOne({
      where: {
        manufacturerCode,
      },
    });
    if (!validManufacturer) {
      throw new BadRequestException(
        `Manufacturer with code ${manufacturerCode} does not exist.`,
      );
    }
  }

  async createFormat(
    manufacturerCode: string,
    dto: CreateOutstandingReportFormatDto,
    dealerCode: string,
    dealerName: string,
  ): Promise<CreateFormatResDto> {
    try {
      const { formatName, formatColumns, groupByColumns } = dto;
      // Validate manufacturer
      await this.validateManufacturer(manufacturerCode);

      const existingFormat = await this.outstandingReportRepository.findOne({
        where: {
          dealerCode,
          manufacturerCode,
          formatName,
        },
      });

      if (existingFormat) {
        throw new ConflictException(
          `Format with name ${formatName} already exists for this dealer.`,
        );
      }

      const savedFormat = this.outstandingReportRepository.create({
        formatName,
        dealerCode,
        formatColumns,
        groupByColumns,
        manufacturerCode,
        createdBy: dealerName,
      });

      return await this.outstandingReportRepository.save(savedFormat);
    } catch (error) {
      Logger.error(
        error.message,
        error,
        'outstanding-report.service.createFormat',
      );
      throw error;
    }
  }

  async getFormatsDropdown(
    manufacturerCode: string,
    dealerCode: string,
  ): Promise<GetFormatDropdownResDto[]> {
    try {
      // Validate manufacturer
      await this.validateManufacturer(manufacturerCode);

      return (await this.outstandingReportRepository.find({
        select: ['id', 'formatName'],
        where: {
          manufacturerCode,
          dealerCode,
        },
      })) as GetFormatDropdownResDto[];
    } catch (error) {
      Logger.error(
        error.message,
        error,
        'outstanding-report.service.getFormatsDropdown',
      );
      throw error;
    }
  }

  async getFormatById(
    manufacturerCode: string,
    id: number,
    dealerCode: string,
  ): Promise<GetFormatByIdResDto> {
    try {
      // Validate manufacturer
      await this.validateManufacturer(manufacturerCode);

      const format = await this.outstandingReportRepository.findOne({
        where: {
          id,
          dealerCode,
          manufacturerCode,
        },
      });

      return format as GetFormatByIdResDto;
    } catch (error) {
      Logger.error(
        error.message,
        error,
        'outstanding-report.service.getFormatById',
      );
      throw error;
    }
  }

  async updateFormatById(
    manufacturerCode: string,
    id: number,
    dto: EditFormatReqDto,
    dealerCode: string,
    dealerName: string,
  ): Promise<UpdatedFormatResDto> {
    try {
      // Validate manufacturer
      await this.validateManufacturer(manufacturerCode);

      const existingFormat = await this.outstandingReportRepository.findOne({
        where: {
          id,
          dealerCode,
          manufacturerCode,
        },
      });

      if (!existingFormat) {
        throw new NotFoundException(
          `Format with id ${id} does not exist for this dealer.`,
        );
      }

      // Check for name duplication if formatName is being updated
      if (dto.formatName && dto.formatName !== existingFormat.formatName) {
        const duplicateFormat = await this.outstandingReportRepository.findOne({
          where: {
            dealerCode,
            manufacturerCode,
            formatName: dto.formatName,
            id: Not(id),
          },
        });

        if (duplicateFormat) {
          throw new ConflictException(
            `Format with name ${dto.formatName} already exists for this dealer.`,
          );
        }
      }

      // Update format
      Object.assign(existingFormat, dto, {
        updatedBy: dealerName,
      });

      return (await this.outstandingReportRepository.save(
        existingFormat,
      )) as UpdatedFormatResDto;
    } catch (error) {
      Logger.error(
        error.message,
        error,
        'outstanding-report.service.updateFormatById',
      );
      throw error;
    }
  }

  async deleteFormatById(
    manufacturerCode: string,
    id: number,
    dealerCode: string,
  ): Promise<void> {
    try {
      // Validate manufacturer
      await this.validateManufacturer(manufacturerCode);

      const deleteResult = await this.outstandingReportRepository.delete({
        id,
        dealerCode,
        manufacturerCode,
      });
      if (deleteResult.affected === 0) {
        throw new NotFoundException(
          `Format with id ${id} does not exist for this dealer.`,
        );
      }
      return;
    } catch (error) {
      Logger.error(
        error.message,
        error,
        'outstanding-report.service.deleteFormatById',
      );
      throw error;
    }
  }
}
