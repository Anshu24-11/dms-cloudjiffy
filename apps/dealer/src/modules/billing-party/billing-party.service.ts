import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import {
  BillingPartyRepository,
  BillingPartyRequestApprovalRepository,
  DealerRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import {
  AddRequestApprovalDto,
  CreateBillingPartyDto,
  UpdateBillingPartyDto,
} from './dto/req';
import { In } from 'typeorm';
import { BillingPartyApprovalStatus } from '@shareable/enum';
import {
  AddRequestApprovalResDto,
  CreateBillingPartyResDto,
  GetSingleBillingPartyResDto,
  PendingApprovalManufacturerResDto,
} from './dto/res';
import { Workbook } from 'exceljs';
import { Response as ExpressResponse } from 'express';

@Injectable()
export class BillingPartyService {
  constructor(
    private readonly billingPartyRepository: BillingPartyRepository,
    private readonly approvalRepository: BillingPartyRequestApprovalRepository,
    private readonly dealerRepository: DealerRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
  ) {}

  private async checkUniqueness(
    dto: CreateBillingPartyDto | UpdateBillingPartyDto,
    id?: number,
  ) {
    // Billing Party Checks
    const billingPartyConditions: any[] = [];
    if (dto?.partyName && dto?.partyName?.trim() !== '')
      billingPartyConditions.push({ partyName: dto?.partyName });

    if (dto?.gstNumber && dto?.gstNumber?.trim() !== '') {
      if (dto?.gstNumber !== 'URP') {
        billingPartyConditions.push({ gstNumber: dto?.gstNumber });
      }
    }

    if (billingPartyConditions && billingPartyConditions?.length > 0) {
      const existingBillingParty = await this.billingPartyRepository.findOne({
        where: billingPartyConditions,
      });

      if (existingBillingParty && existingBillingParty.id !== id) {
        if (dto?.partyName && existingBillingParty.partyName === dto?.partyName)
          throw new ConflictException(
            'Billing party with this party name already exists',
          );
        if (dto?.gstNumber && dto?.gstNumber?.trim() !== '') {
          if (
            dto?.gstNumber !== 'URP' &&
            existingBillingParty.gstNumber === dto?.gstNumber
          )
            throw new ConflictException(
              'Billing party with this GST number already exists',
            );
        }
      }
    }
  }

  async addRequestApproval(
    dealerCode: string,
    dto: AddRequestApprovalDto,
  ): Promise<AddRequestApprovalResDto> {
    if (!dealerCode) {
      throw new BadRequestException('Dealer code is required');
    }

    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode },
      });
      if (!dealer) {
        throw new BadRequestException('Invalid dealer code');
      }

      // Check for existing approval request
      const existingApproval = await this.approvalRepository.findOne({
        where: {
          dealerCode,
          billingPartyId: dto.billingPartyId,
          manufacturerCode: dto.manufacturerCode,
        },
      });

      if (existingApproval) {
        if (
          existingApproval.approvalStatus ===
          BillingPartyApprovalStatus.APPROVED
        ) {
          throw new ConflictException(
            'Billing Party is already approved for this manufacturer',
          );
        }
        if (
          existingApproval.approvalStatus === BillingPartyApprovalStatus.PENDING
        ) {
          return existingApproval;
        }
        if (
          existingApproval.approvalStatus ===
          BillingPartyApprovalStatus.REJECTED
        ) {
          existingApproval.approvalStatus = BillingPartyApprovalStatus.PENDING;
          return await this.approvalRepository.save(existingApproval);
        }
      }

      // Create new request if not found
      const approvalRequest = this.approvalRepository.create({
        ...dto,
        dealerCode,
        approvalStatus: BillingPartyApprovalStatus.PENDING,
        createdBy: dealerCode,
      });

      return await this.approvalRepository.save(approvalRequest);
    } catch (error) {
      Logger.error(
        `Error adding request approval for billing party ${dto.billingPartyId}: ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }

  async findPendingApprovalManufacturers(
    dealerCode: string,
    billingPartyId: number,
  ): Promise<PendingApprovalManufacturerResDto[]> {
    if (!dealerCode) {
      throw new BadRequestException('Dealer code is required');
    }

    try {
      // Fetch dealer
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode },
      });
      if (!dealer) {
        throw new BadRequestException('Invalid dealer code');
      }
      if (!dealer || !dealer.manufacturerCodes?.length) {
        return [];
      }

      // Fetch PENDING approvals for this dealer + billing party
      const pendingApprovals = await this.approvalRepository.find({
        where: {
          dealerCode,
          billingPartyId,
          approvalStatus: In([
            BillingPartyApprovalStatus.PENDING,
            BillingPartyApprovalStatus.APPROVED,
          ]),
          manufacturerCode: In(dealer.manufacturerCodes),
        },
      });

      // Extract manufacturer codes that have PENDING approvals
      const pendingManufacturerCodes = new Set(
        pendingApprovals.map((app) => app.manufacturerCode),
      );

      // Remove pending ones from dealer.manufacturerCodes
      const remainingManufacturerCodes = dealer.manufacturerCodes.filter(
        (code) => !pendingManufacturerCodes.has(code),
      );

      // Fetch manufacturer details for remaining codes
      const manufacturers = await this.manufacturerRepository.find({
        where: {
          manufacturerCode: In(remainingManufacturerCodes),
        },
      });

      return manufacturers.map((manufacturer) => ({
        manufacturerCode: manufacturer.manufacturerCode,
        manufacturerName: manufacturer.manufacturerName,
        gstNumber: manufacturer.gstNumber,
        address: manufacturer.address,
      }));
    } catch (error) {
      Logger.error(
        `Error fetching manufacturers for billing party ${billingPartyId}: ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }

  async createBillingParty(dealerCode: string, dto: CreateBillingPartyDto) {
    if (!dealerCode) {
      throw new BadRequestException('Dealer code is required');
    }
    const dlrCode = await this.dealerRepository.findOne({
      where: { dealerCode },
    });

    if (!dlrCode) {
      throw new BadRequestException('Invalid dealer code');
    }

    await this.checkUniqueness(dto);

    dto.gstNumber = dto.gstNumber?.trim() === '' ? null : dto.gstNumber;

    try {
      const billingParty = this.billingPartyRepository.create({
        ...dto,
        dealerCode,
        isActive: true,
        createdBy: dealerCode,
      });

      return await this.billingPartyRepository.save(billingParty);
    } catch (error) {
      Logger.error(error.message, error.stack);
      throw error;
    }
  }

  async findAllUnderDealer(dealerCode: string) {
    if (!dealerCode) {
      throw new BadRequestException('Dealer code is required');
    }

    try {
      const billingParties = await this.billingPartyRepository
        .createQueryBuilder('billingParty')
        .leftJoinAndSelect('billingParty.approvals', 'approvals')
        .leftJoinAndSelect('approvals.manufacturer', 'manufacturer')
        .where('billingParty.dealerCode = :dealerCode', { dealerCode })
        .orderBy('billingParty.createdAt', 'DESC')
        .select([
          'billingParty.id',
          'billingParty.dealerCode',
          'billingParty.partyName',
          'billingParty.gstNumber',
          'billingParty.mobileNumber',
          'billingParty.email',
          'billingParty.isActive',
        ])
        .addSelect([
          'approvals.id',
          'approvals.approvalStatus',
          'manufacturer.manufacturerName',
        ])
        .getMany();

      return billingParties.map((bp) => ({
        dealerCode: bp?.dealerCode,
        billingPartyId: bp?.id,
        partyName: bp?.partyName,
        gstNumber: bp?.gstNumber,
        mobileNumber: bp?.mobileNumber,
        email: bp?.email,
        isActive: bp?.isActive,
        approvals:
          bp?.approvals?.map((app) => ({
            manufacturerName: app?.manufacturer?.manufacturerName || 'N/A',
            approvalStatus: app?.approvalStatus,
          })) || [],
      }));
    } catch (error) {
      Logger.error(
        `Error fetching billing parties for dealer ${dealerCode}: ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }

  async findById(billingPartyId: number): Promise<GetSingleBillingPartyResDto> {
    try {
      const billingParty = await this.billingPartyRepository.findOne({
        where: { id: billingPartyId },
      });

      if (!billingParty) {
        throw new NotFoundException('Billing party not found');
      }

      return billingParty;
    } catch (error) {
      Logger.error(error.message, error.stack);
      throw error;
    }
  }

  async updateBillingParty(
    billingPartyId: number,
    dealerCode: string,
    dto: UpdateBillingPartyDto,
  ): Promise<CreateBillingPartyResDto> {
    if (!dealerCode) {
      throw new BadRequestException('Dealer code is required');
    }
    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode: dealerCode },
      });

      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }
      const billingParty = await this.billingPartyRepository.findOne({
        where: { id: billingPartyId, dealerCode },
      });

      if (!billingParty) {
        throw new NotFoundException('Billing party not found');
      }

      await this.checkUniqueness(dto, billingPartyId);

      await this.billingPartyRepository.update(
        { id: billingPartyId, dealerCode },
        { ...dto, updatedBy: dealerCode },
      );
      // Return updated entity mapped to response DTO
      const updated = await this.billingPartyRepository.findOneBy({
        id: billingPartyId,
        dealerCode,
      });
      if (!updated) {
        throw new NotFoundException('Billing party not found after update');
      }
      return updated;
    } catch (error) {
      Logger.error(error.message, error.stack);
      throw error;
    }
  }

  async removeBillingParty(billingPartyId: number, dealerCode: string) {
    if (!dealerCode) {
      throw new BadRequestException('Dealer code is required');
    }

    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode },
      });
      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }
      const billingParty = await this.billingPartyRepository.findOne({
        where: { id: billingPartyId, dealerCode },
      });

      if (!billingParty) {
        throw new NotFoundException('Billing party not found');
      }

      await this.approvalRepository.delete({ billingPartyId });

      await this.billingPartyRepository.remove(billingParty);

      return;
    } catch (error) {
      Logger.error(
        `Error removing billing party ${billingPartyId}: ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }

  async exportToExcel(dealerCode: string, res: ExpressResponse) {
    if (!dealerCode) {
      throw new BadRequestException('Dealer code is required');
    }

    try {
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode },
      });
      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }

      const billingParties = await this.billingPartyRepository.find({
        where: { dealerCode },
        order: { createdAt: 'DESC' },
      });

      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Billing Parties');

      worksheet.columns = [
        { header: 'SR. NO.', key: 'srNo', width: 10 },
        { header: 'PARTY NAME', key: 'partyName', width: 30 },
        { header: 'GST NO.', key: 'gstNumber', width: 20 },
        { header: 'MOBILE NO.', key: 'mobileNumber', width: 15 },
        { header: 'EMAIL', key: 'email', width: 25 },
        { header: 'STATUS', key: 'status', width: 15 },
      ];

      billingParties.forEach((bp, index) => {
        worksheet.addRow({
          srNo: index + 1,
          partyName: bp?.partyName,
          gstNumber: bp?.gstNumber || '-',
          mobileNumber: bp?.mobileNumber || '-',
          email: bp?.email || '-',
          status: bp?.isActive ? 'ACTIVE' : 'INACTIVE',
        });
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      const fileName = `Billing_Party_${new Date()
        .toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' })
        .replace(' ', 'T')
        .replace(/:/g, '-')}.xlsx`;
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${fileName}"`,
      );

      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      Logger.error(
        `Error exporting billing parties to excel for dealer ${dealerCode}: ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }
}
