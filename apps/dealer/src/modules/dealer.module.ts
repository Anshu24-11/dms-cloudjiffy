import { Module } from '@nestjs/common';
import { DealerController } from './dealer.controller';
import { DealerService } from './dealer.service';
import { Logger } from '@shareable/logger';
import { DatabaseModule } from '@shareable/database/database.module';
import { RepositoryModule } from '@shareable/database/repository.module';
import { LoggerModule } from '@shareable/modules/logger/fileLogger.module';
import { ConfigurationModule } from '@shareable/configuration/configuration.module';
import { DealerAuthModule } from './auth/dealer-auth.module';
import { ManufacturerModule } from './manufacturer/manufacturer.module';
import { BillingPartyModule } from './billing-party/billing-party.module';
import { ComplaintModule } from './complaint/complaint.module';
import { OrdersModule } from './orders/orders.module';
import { SyncThirdPartyModule } from '@shareable/modules/sync-third-party/sync-third-party.module';
import { DocumentModule } from './document/document.module';
import { DeliveryOrdersModule } from './delivery-orders/delivery-orders.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { WhatsAppModule } from '@shareable/modules/whatsapp/whatsapp.module';
import { OutstandingReportModule } from './outstanding-report/outstanding-report.module';
import { LedgerModule } from './ledger/ledger.module';

@Module({
  imports: [
    ConfigurationModule,
    DatabaseModule,
    RepositoryModule,
    LoggerModule,
    SyncThirdPartyModule,
    WhatsAppModule,
    DealerAuthModule,
    ManufacturerModule,
    BillingPartyModule,
    ComplaintModule,
    OrdersModule,
    DocumentModule,
    DeliveryOrdersModule,
    DashboardModule,
    OutstandingReportModule,
    LedgerModule,
  ],
  controllers: [DealerController],
  providers: [Logger, DealerService],
})
export class DealerModule {}
