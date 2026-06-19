import { Module } from '@nestjs/common';
import { ManufacturerController } from './manufacturer.controller';
import { ManufacturerService } from './manufacturer.service';

import { Logger } from '@shareable/logger';
import { DatabaseModule } from '@shareable/database/database.module';
import { RepositoryModule } from '@shareable/database/repository.module';
import { LoggerModule } from '@shareable/modules/logger/fileLogger.module';
import { ConfigurationModule } from '@shareable/configuration/configuration.module';
import { ManufacturerAuthModule } from './auth/manufacturer-auth.module';
import { CompanyModule } from './company/company.module';
import { LotModule } from './lot/lot.module';
import { ItemModule } from './item/item.module';
import { DesignModule } from './design/design.module';
import { PartyModule } from './party/party.module';
import { SubGradeModule } from './sub-grade/sub-grade.module';
import { PaymentTermModule } from './payment-term/payment-term.module';
import { GradeModule } from './grade/grade.module';
import { DocumentModule } from './document/document.module';
import { ComplaintModule } from './complaint/complaint.module';
import { OrdersModule } from './orders/orders.module';
import { SubscriptionModule } from './subscription/subscription.module';
import { SyncThirdPartyModule } from '@shareable/modules/sync-third-party/sync-third-party.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { DeliveryOrdersModule } from './delivery-orders/delivery-orders.module';
import { PriceListModule } from './price-list/price-list.module';
import { DealersModule } from './dealers/dealers.module';
import { LedMasterModule } from './led-master/led-master.module';
import { OutstandingReportModule } from './outstanding-report/outstanding-report.module';
import { WhatsAppModule } from '@shareable/modules/whatsapp/whatsapp.module';

@Module({
  imports: [
    ConfigurationModule,
    DatabaseModule,
    RepositoryModule,
    LoggerModule,
    SyncThirdPartyModule,
    WhatsAppModule,
    ManufacturerAuthModule,
    CompanyModule,
    LotModule,
    ItemModule,
    DesignModule,
    PartyModule,
    SubGradeModule,
    PaymentTermModule,
    GradeModule,
    DocumentModule,
    DealersModule,
    ComplaintModule,
    OrdersModule,
    DashboardModule,
    SubscriptionModule,
    DeliveryOrdersModule,
    PriceListModule,
    LedMasterModule,
    OutstandingReportModule,
  ],
  controllers: [ManufacturerController],
  providers: [Logger, ManufacturerService],
})
export class ManufacturerModule {}
