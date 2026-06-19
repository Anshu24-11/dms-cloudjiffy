import { BadRequestException, Injectable } from '@nestjs/common';
import {
  DealerRepository,
  DealerOrderRepository,
  ManufacturerRepository,
  ComplaintRepository,
  SyncStatusRepository,
} from '@shareable/database/repository';
import { AuthRequest } from '@shareable/interface';
import { GetDealerDashboardReqDto } from './dto/req';
import {
  ComplaintStatusEnum,
  DealerOrderStatusEnum,
  SyncRemarks,
  SyncStatus,
} from '@shareable/enum';
import { GetDealerDashboardResDto } from './dto/res';
import { Logger } from '@shareable/logger';

@Injectable()
export class DashboardService {
  constructor(
    private readonly dealerRepository: DealerRepository,
    private readonly dealerOrderRepository: DealerOrderRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly complaintRepository: ComplaintRepository,
    private readonly syncStatusRepository: SyncStatusRepository,
  ) {}

  private async validateManufacturer(manufacturerCode: string) {
    const manufacturer = await this.manufacturerRepository.findOne({
      where: { manufacturerCode },
    });

    if (!manufacturer) {
      throw new BadRequestException(
        `Invalid manufacturer code: ${manufacturerCode}`,
      );
    }

    return manufacturer;
  }

  private async validateDealer(dealerCode: string, manufacturerCode: string) {
    const dealer = await this.dealerRepository.findOne({
      where: { dealerCode },
    });
    if (!dealer || !dealer.manufacturerCodes?.includes(manufacturerCode)) {
      throw new BadRequestException(
        `Invalid manufacturer code for this dealer: ${manufacturerCode}`,
      );
    }

    return dealer;
  }

  async getDashboardData(
    req: AuthRequest,
    manufacturerCode: string,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    dto: GetDealerDashboardReqDto,
  ): Promise<GetDealerDashboardResDto> {
    try {
      await this.validateManufacturer(manufacturerCode);

      const { dealerCode } = await this.validateDealer(
        String(req.user.id),
        manufacturerCode,
      );

      const [dealerOrdersRaw, dealerComplaintRaw, lastSyncRaw] =
        await Promise.all([
          this.dealerOrderRepository
            .createQueryBuilder('order')
            .select([
              'COUNT(order.id) AS pendingOrder',
              'SUM(order.itemQuantity) AS quantity',
            ])
            .where('order.dealerCode = :dealerCode', { dealerCode })
            .andWhere('order.manufacturerCode = :manufacturerCode', {
              manufacturerCode,
            })
            .andWhere('order.orderStatus = :orderStatus', {
              orderStatus: DealerOrderStatusEnum.PENDING,
            })
            .getRawOne(),
          this.complaintRepository
            .createQueryBuilder('complaint')
            .select([
              'SUM(CASE WHEN complaint.status = :openStatus THEN 1 ELSE 0 END) AS open',
              'SUM(CASE WHEN complaint.status = :closeStatus THEN 1 ELSE 0 END) AS close',
              'COUNT(complaint.id) AS total',
            ])
            .where('complaint.dealerCode = :dealerCode', { dealerCode })
            .andWhere('complaint.manufacturerCode = :manufacturerCode', {
              manufacturerCode,
            })
            .setParameters({
              openStatus: ComplaintStatusEnum.OPEN,
              closeStatus: ComplaintStatusEnum.CLOSE,
            })
            .getRawOne(),

          this.syncStatusRepository
            .createQueryBuilder('sync')
            .select('MAX(sync.lastSyncAt)', 'lastSyncAt')
            .where('sync.manufacturerCode = :manufacturerCode', {
              manufacturerCode,
            })
            .andWhere('sync.status = :status', { status: SyncStatus.SUCCESS })
            .andWhere('sync.remarks = :remarks', {
              remarks: SyncRemarks.UPLOAD,
            })
            .getRawOne(),
        ]);
      return {
        orders: {
          pending: Number(dealerOrdersRaw?.pendingOrder) || 0,
          quantity: Number(dealerOrdersRaw?.quantity) || 0,
        },
        complaints: {
          open: Number(dealerComplaintRaw?.open) || 0,
          close: Number(dealerComplaintRaw?.close) || 0,
          total: Number(dealerComplaintRaw?.total) || 0,
        },
        lastSyncData: {
          lastSyncAt: lastSyncRaw?.lastSyncAt ?? null,
        },
      };
    } catch (error) {
      Logger.error(error.message, error, 'DashboardService');
      throw error;
    }
  }
}
