import { Injectable } from '@nestjs/common';
import { AccountLedgerRepository } from '@shareable/database/repository';
import { GetLedgerBillingPartyListResDto } from './dto/res';
import { Logger } from '@shareable/logger';

@Injectable()
export class LedgerService {
  constructor(
    private readonly accountLedgerRepository: AccountLedgerRepository,
  ) {}

  async getBillingParty(
    manufacturerCode: string,
  ): Promise<GetLedgerBillingPartyListResDto[]> {
    try {
      const result = await this.accountLedgerRepository
        .createQueryBuilder('acc')
        .select('acc.bookName', 'bookName')
        .where('acc.manufacturerCode = :manufacturerCode', { manufacturerCode })
        .groupBy('acc.bookName')
        .getRawMany();

      return result.map((item) => ({
        key: item.bookName,
        value: item.bookName,
      }));
    } catch (error) {
      Logger.error(error.message, error, 'ledger.service.getBillingParty');
      throw error;
    }
  }
}
