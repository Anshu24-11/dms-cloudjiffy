import { Injectable, Logger } from '@nestjs/common';
import { SyncStatusRepository } from '../../database/repository';
import { SyncRemarks } from '../../enum/sync-remarks.enum';

@Injectable()
export class SyncThirdPartyService {
  private readonly logger = new Logger(SyncThirdPartyService.name);

  constructor(private readonly syncStatusRepository: SyncStatusRepository) {}

  async thirdPartySyncStatus(
    manufacturerCode: string,
    tableName: string,
    status: string,
    remarks: SyncRemarks,
  ): Promise<void> {
    try {
      await this.syncStatusRepository.save({
        manufacturerCode,
        tableName,
        lastSyncAt: new Date(),
        status,
        remarks,
      });
    } catch (error) {
      this.logger.error(
        `Error saving sync status for table ${tableName}:`,
        error.stack,
      );
    }
  }
}
