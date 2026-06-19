/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((module) => {

module.exports = require("@nestjs/core");

/***/ }),
/* 2 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerModule = void 0;
const common_1 = __webpack_require__(3);
const dealer_controller_1 = __webpack_require__(4);
const dealer_service_1 = __webpack_require__(5);
const logger_1 = __webpack_require__(6);
const database_module_1 = __webpack_require__(7);
const repository_module_1 = __webpack_require__(10);
const fileLogger_module_1 = __webpack_require__(104);
const configuration_module_1 = __webpack_require__(108);
const dealer_auth_module_1 = __webpack_require__(111);
const manufacturer_module_1 = __webpack_require__(149);
const billing_party_module_1 = __webpack_require__(159);
const complaint_module_1 = __webpack_require__(174);
const orders_module_1 = __webpack_require__(194);
const sync_third_party_module_1 = __webpack_require__(220);
const document_module_1 = __webpack_require__(222);
const delivery_orders_module_1 = __webpack_require__(235);
const dashboard_module_1 = __webpack_require__(250);
const whatsapp_module_1 = __webpack_require__(257);
const outstanding_report_module_1 = __webpack_require__(258);
const ledger_module_1 = __webpack_require__(269);
let DealerModule = class DealerModule {
};
exports.DealerModule = DealerModule;
exports.DealerModule = DealerModule = __decorate([
    (0, common_1.Module)({
        imports: [
            configuration_module_1.ConfigurationModule,
            database_module_1.DatabaseModule,
            repository_module_1.RepositoryModule,
            fileLogger_module_1.LoggerModule,
            sync_third_party_module_1.SyncThirdPartyModule,
            whatsapp_module_1.WhatsAppModule,
            dealer_auth_module_1.DealerAuthModule,
            manufacturer_module_1.ManufacturerModule,
            billing_party_module_1.BillingPartyModule,
            complaint_module_1.ComplaintModule,
            orders_module_1.OrdersModule,
            document_module_1.DocumentModule,
            delivery_orders_module_1.DeliveryOrdersModule,
            dashboard_module_1.DashboardModule,
            outstanding_report_module_1.OutstandingReportModule,
            ledger_module_1.LedgerModule,
        ],
        controllers: [dealer_controller_1.DealerController],
        providers: [logger_1.Logger, dealer_service_1.DealerService],
    })
], DealerModule);


/***/ }),
/* 3 */
/***/ ((module) => {

module.exports = require("@nestjs/common");

/***/ }),
/* 4 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerController = void 0;
const common_1 = __webpack_require__(3);
const dealer_service_1 = __webpack_require__(5);
let DealerController = class DealerController {
    constructor(dealerService) {
        this.dealerService = dealerService;
    }
    getHello() {
        return this.dealerService.getHello();
    }
};
exports.DealerController = DealerController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], DealerController.prototype, "getHello", null);
exports.DealerController = DealerController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof dealer_service_1.DealerService !== "undefined" && dealer_service_1.DealerService) === "function" ? _a : Object])
], DealerController);


/***/ }),
/* 5 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerService = void 0;
const common_1 = __webpack_require__(3);
let DealerService = class DealerService {
    getHello() {
        return 'Hello World!';
    }
};
exports.DealerService = DealerService;
exports.DealerService = DealerService = __decorate([
    (0, common_1.Injectable)()
], DealerService);


/***/ }),
/* 6 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Logger = void 0;
const common_1 = __webpack_require__(3);
let Logger = class Logger extends common_1.Logger {
};
exports.Logger = Logger;
exports.Logger = Logger = __decorate([
    (0, common_1.Injectable)()
], Logger);


/***/ }),
/* 7 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DatabaseModule = void 0;
const common_1 = __webpack_require__(3);
const typeorm_1 = __webpack_require__(8);
const config_1 = __webpack_require__(9);
const databaseFactory = (configService) => {
    return {
        ...configService.get('database'),
        autoLoadEntities: true,
    };
};
let DatabaseModule = class DatabaseModule {
};
exports.DatabaseModule = DatabaseModule;
exports.DatabaseModule = DatabaseModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: databaseFactory,
            }),
        ],
    })
], DatabaseModule);


/***/ }),
/* 8 */
/***/ ((module) => {

module.exports = require("@nestjs/typeorm");

/***/ }),
/* 9 */
/***/ ((module) => {

module.exports = require("@nestjs/config");

/***/ }),
/* 10 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RepositoryModule = void 0;
const common_1 = __webpack_require__(3);
const typeorm_1 = __webpack_require__(8);
const entities_1 = __webpack_require__(11);
const repository_1 = __webpack_require__(70);
let RepositoryModule = class RepositoryModule {
};
exports.RepositoryModule = RepositoryModule;
exports.RepositoryModule = RepositoryModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                entities_1.ManufacturerEntity,
                entities_1.SubscriptionEntity,
                entities_1.DealerEntity,
                entities_1.CompanyEntity,
                entities_1.OrderConfigEntity,
                entities_1.BillingPartyEntity,
                entities_1.BillingPartyRequestApprovalEntity,
                entities_1.HsnEntity,
                entities_1.ItemHeadEntity,
                entities_1.ItemGroupEntity,
                entities_1.ItemEntity,
                entities_1.DesignEntity,
                entities_1.LotEntity,
                entities_1.GradeEntity,
                entities_1.SubGradeEntity,
                entities_1.PriceListEntity,
                entities_1.PaymentTermEntity,
                entities_1.PartyGroupEntity,
                entities_1.PartyEntity,
                entities_1.PartyMappingEntity,
                entities_1.DealerOrderEntity,
                entities_1.DeliveryOrderEntity,
                entities_1.AccountLedgerEntity,
                entities_1.ComplaintEntity,
                entities_1.ComplaintActionLogEntity,
                entities_1.DealerRequestEntity,
                entities_1.DocumentEntity,
                entities_1.SyncStatusEntity,
                entities_1.OutstandingFormatEntity,
                entities_1.OutstandingEntity,
                entities_1.SubscriptionDealerEntity,
                entities_1.LedMasterEntity,
            ]),
        ],
        providers: [
            repository_1.ManufacturerRepository,
            repository_1.SubscriptionRepository,
            repository_1.DealerRepository,
            repository_1.CompanyRepository,
            repository_1.OrderConfigRepository,
            repository_1.BillingPartyRepository,
            repository_1.BillingPartyRequestApprovalRepository,
            repository_1.HsnRepository,
            repository_1.ItemHeadRepository,
            repository_1.ItemGroupRepository,
            repository_1.ItemRepository,
            repository_1.DesignRepository,
            repository_1.LotRepository,
            repository_1.GradeRepository,
            repository_1.SubGradeRepository,
            repository_1.PriceListRepository,
            repository_1.PaymentTermRepository,
            repository_1.PartyGroupRepository,
            repository_1.PartyRepository,
            repository_1.PartyMappingRepository,
            repository_1.DealerOrderRepository,
            repository_1.DeliveryOrderRepository,
            repository_1.AccountLedgerRepository,
            repository_1.ComplaintRepository,
            repository_1.ComplaintActionLogRepository,
            repository_1.DealerRequestRepository,
            repository_1.DocumentRepository,
            repository_1.SyncStatusRepository,
            repository_1.OutstandingFormatRepository,
            repository_1.OutstandingRepository,
            repository_1.SubscriptionDealerRepository,
            repository_1.LedMasterRepository,
        ],
        exports: [
            repository_1.ManufacturerRepository,
            repository_1.SubscriptionRepository,
            repository_1.DealerRepository,
            repository_1.CompanyRepository,
            repository_1.OrderConfigRepository,
            repository_1.BillingPartyRepository,
            repository_1.BillingPartyRequestApprovalRepository,
            repository_1.HsnRepository,
            repository_1.ItemHeadRepository,
            repository_1.ItemGroupRepository,
            repository_1.ItemRepository,
            repository_1.DesignRepository,
            repository_1.LotRepository,
            repository_1.GradeRepository,
            repository_1.SubGradeRepository,
            repository_1.PriceListRepository,
            repository_1.PaymentTermRepository,
            repository_1.PartyGroupRepository,
            repository_1.PartyRepository,
            repository_1.PartyMappingRepository,
            repository_1.DealerOrderRepository,
            repository_1.DeliveryOrderRepository,
            repository_1.AccountLedgerRepository,
            repository_1.ComplaintRepository,
            repository_1.ComplaintActionLogRepository,
            repository_1.DealerRequestRepository,
            repository_1.DocumentRepository,
            repository_1.SyncStatusRepository,
            repository_1.OutstandingFormatRepository,
            repository_1.OutstandingRepository,
            repository_1.SubscriptionDealerRepository,
            repository_1.LedMasterRepository,
        ],
    })
], RepositoryModule);


/***/ }),
/* 11 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(12), exports);
__exportStar(__webpack_require__(14), exports);
__exportStar(__webpack_require__(40), exports);
__exportStar(__webpack_require__(41), exports);
__exportStar(__webpack_require__(42), exports);
__exportStar(__webpack_require__(43), exports);
__exportStar(__webpack_require__(44), exports);
__exportStar(__webpack_require__(45), exports);
__exportStar(__webpack_require__(46), exports);
__exportStar(__webpack_require__(47), exports);
__exportStar(__webpack_require__(48), exports);
__exportStar(__webpack_require__(49), exports);
__exportStar(__webpack_require__(50), exports);
__exportStar(__webpack_require__(51), exports);
__exportStar(__webpack_require__(52), exports);
__exportStar(__webpack_require__(53), exports);
__exportStar(__webpack_require__(54), exports);
__exportStar(__webpack_require__(55), exports);
__exportStar(__webpack_require__(56), exports);
__exportStar(__webpack_require__(57), exports);
__exportStar(__webpack_require__(58), exports);
__exportStar(__webpack_require__(59), exports);
__exportStar(__webpack_require__(60), exports);
__exportStar(__webpack_require__(61), exports);
__exportStar(__webpack_require__(62), exports);
__exportStar(__webpack_require__(63), exports);
__exportStar(__webpack_require__(64), exports);
__exportStar(__webpack_require__(65), exports);
__exportStar(__webpack_require__(66), exports);
__exportStar(__webpack_require__(67), exports);
__exportStar(__webpack_require__(68), exports);
__exportStar(__webpack_require__(69), exports);


/***/ }),
/* 12 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ManufacturerEntity = void 0;
const typeorm_1 = __webpack_require__(13);
let ManufacturerEntity = class ManufacturerEntity {
};
exports.ManufacturerEntity = ManufacturerEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'MNF_CODE', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], ManufacturerEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_NAME', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], ManufacturerEntity.prototype, "manufacturerName", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'GST_NMBR',
        type: 'varchar',
        length: 20,
        nullable: true,
        default: null,
    }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "gstNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_ADDR', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], ManufacturerEntity.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_PHON', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], ManufacturerEntity.prototype, "mobileNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CP_NAME', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], ManufacturerEntity.prototype, "contactPerson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_WANO', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", String)
], ManufacturerEntity.prototype, "whatsappNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_WANO_2', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "whatsappNumber2", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_WANO_3', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "whatsappNumber3", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_WANO_4', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "whatsappNumber4", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_WANO_5', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "whatsappNumber5", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_WANO_6', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "whatsappNumber6", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_WANO_7', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "whatsappNumber7", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_WANO_8', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "whatsappNumber8", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_WANO_9', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "whatsappNumber9", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_WANO_10', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "whatsappNumber10", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_EMID', type: 'varchar', unique: true }),
    __metadata("design:type", String)
], ManufacturerEntity.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_PASS', type: 'varchar' }),
    __metadata("design:type", String)
], ManufacturerEntity.prototype, "password", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'OTP_CODE', type: 'char', length: 6, nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "otpCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'OTP_EXPR_AT', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "otpExpiryAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_EMAIL_VRFD', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ManufacturerEntity.prototype, "isEmailVerified", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_PASS_CHNGD', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ManufacturerEntity.prototype, "isPasswordChanged", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EML_OTP_CODE', type: 'char', length: 6, nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "emailOtpCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EML_OTP_EXPR_AT', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], ManufacturerEntity.prototype, "emailOtpExpiryAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_ACTIVE', type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ManufacturerEntity.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SUBS_CODES', type: 'simple-array', nullable: true }),
    __metadata("design:type", Array)
], ManufacturerEntity.prototype, "subscriptionsCodes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_CODES', type: 'simple-array', nullable: true }),
    __metadata("design:type", Array)
], ManufacturerEntity.prototype, "dealerCodes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BLG_PRTY_IDS', type: 'simple-array', nullable: true }),
    __metadata("design:type", Array)
], ManufacturerEntity.prototype, "billingPartyIds", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CREATED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], ManufacturerEntity.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'UPDATED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], ManufacturerEntity.prototype, "updatedBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], ManufacturerEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], ManufacturerEntity.prototype, "updatedAt", void 0);
exports.ManufacturerEntity = ManufacturerEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'MNUFCTR_MAST' })
], ManufacturerEntity);


/***/ }),
/* 13 */
/***/ ((module) => {

module.exports = require("typeorm");

/***/ }),
/* 14 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SubscriptionEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const enum_1 = __webpack_require__(15);
const interface_1 = __webpack_require__(30);
let SubscriptionEntity = class SubscriptionEntity {
};
exports.SubscriptionEntity = SubscriptionEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'SUBS_CODE', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], SubscriptionEntity.prototype, "subscriptionCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar' }),
    __metadata("design:type", String)
], SubscriptionEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, {
        createForeignKeyConstraints: false,
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'MNF_CODE',
        referencedColumnName: 'manufacturerCode',
    }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], SubscriptionEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ALLOW_DLRSNO', type: 'bigint', default: 0 }),
    __metadata("design:type", Number)
], SubscriptionEntity.prototype, "allowedDealersNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'SUBS_TYPE',
        type: 'enum',
        enum: enum_1.SubscriptionTypeEnum,
    }),
    __metadata("design:type", typeof (_b = typeof enum_1.SubscriptionTypeEnum !== "undefined" && enum_1.SubscriptionTypeEnum) === "function" ? _b : Object)
], SubscriptionEntity.prototype, "subscriptionType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'START_DATE', type: 'timestamp' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], SubscriptionEntity.prototype, "startDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'END_DATE', type: 'timestamp' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], SubscriptionEntity.prototype, "endDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'INVC_NMBR', type: 'varchar' }),
    __metadata("design:type", String)
], SubscriptionEntity.prototype, "invoiceNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'INVC_DATE', type: 'timestamp' }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], SubscriptionEntity.prototype, "invoiceDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SUBS_PRMISN', type: 'json' }),
    __metadata("design:type", typeof (_f = typeof interface_1.SubscriptionPermissions !== "undefined" && interface_1.SubscriptionPermissions) === "function" ? _f : Object)
], SubscriptionEntity.prototype, "subscriptionPermissions", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_ACTIVE', type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], SubscriptionEntity.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_VERIFIED', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], SubscriptionEntity.prototype, "isVerified", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_CODES', type: 'simple-array', nullable: true }),
    __metadata("design:type", Object)
], SubscriptionEntity.prototype, "dealerCodes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CREATED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], SubscriptionEntity.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'UPDATED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], SubscriptionEntity.prototype, "updatedBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_g = typeof Date !== "undefined" && Date) === "function" ? _g : Object)
], SubscriptionEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_h = typeof Date !== "undefined" && Date) === "function" ? _h : Object)
], SubscriptionEntity.prototype, "updatedAt", void 0);
exports.SubscriptionEntity = SubscriptionEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'SUBS_MAST' })
], SubscriptionEntity);


/***/ }),
/* 15 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(16), exports);
__exportStar(__webpack_require__(17), exports);
__exportStar(__webpack_require__(18), exports);
__exportStar(__webpack_require__(19), exports);
__exportStar(__webpack_require__(20), exports);
__exportStar(__webpack_require__(21), exports);
__exportStar(__webpack_require__(22), exports);
__exportStar(__webpack_require__(23), exports);
__exportStar(__webpack_require__(24), exports);
__exportStar(__webpack_require__(25), exports);
__exportStar(__webpack_require__(26), exports);
__exportStar(__webpack_require__(27), exports);
__exportStar(__webpack_require__(28), exports);
__exportStar(__webpack_require__(29), exports);


/***/ }),
/* 16 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.EnvironmentEnum = void 0;
var EnvironmentEnum;
(function (EnvironmentEnum) {
    EnvironmentEnum["Development"] = "development";
    EnvironmentEnum["Staging"] = "staging";
    EnvironmentEnum["Producation"] = "producation";
})(EnvironmentEnum || (exports.EnvironmentEnum = EnvironmentEnum = {}));


/***/ }),
/* 17 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SubscriptionTypeEnum = void 0;
var SubscriptionTypeEnum;
(function (SubscriptionTypeEnum) {
    SubscriptionTypeEnum["YEARLY"] = "yearly";
    SubscriptionTypeEnum["HALF_YEARLY"] = "half yearly";
    SubscriptionTypeEnum["QUARTERLY"] = "quarterly";
    SubscriptionTypeEnum["MONTHLY"] = "monthly";
})(SubscriptionTypeEnum || (exports.SubscriptionTypeEnum = SubscriptionTypeEnum = {}));


/***/ }),
/* 18 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerStatusEnum = void 0;
var DealerStatusEnum;
(function (DealerStatusEnum) {
    DealerStatusEnum["PENDING"] = "pending";
    DealerStatusEnum["APPROVED"] = "approved";
    DealerStatusEnum["REJECTED"] = "rejected";
    DealerStatusEnum["BLACKLISTED"] = "blacklisted";
})(DealerStatusEnum || (exports.DealerStatusEnum = DealerStatusEnum = {}));


/***/ }),
/* 19 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BillingPartyApprovalStatus = void 0;
var BillingPartyApprovalStatus;
(function (BillingPartyApprovalStatus) {
    BillingPartyApprovalStatus["PENDING"] = "pending";
    BillingPartyApprovalStatus["APPROVED"] = "approved";
    BillingPartyApprovalStatus["REJECTED"] = "rejected";
})(BillingPartyApprovalStatus || (exports.BillingPartyApprovalStatus = BillingPartyApprovalStatus = {}));


/***/ }),
/* 20 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RoleEnum = void 0;
var RoleEnum;
(function (RoleEnum) {
    RoleEnum["Manufacturer"] = "MANUFACTURER";
    RoleEnum["Dealer"] = "DEALER";
})(RoleEnum || (exports.RoleEnum = RoleEnum = {}));


/***/ }),
/* 21 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ComplaintStatusEnum = void 0;
var ComplaintStatusEnum;
(function (ComplaintStatusEnum) {
    ComplaintStatusEnum["PENDING"] = "pending";
    ComplaintStatusEnum["OPEN"] = "open";
    ComplaintStatusEnum["CLOSE"] = "close";
})(ComplaintStatusEnum || (exports.ComplaintStatusEnum = ComplaintStatusEnum = {}));


/***/ }),
/* 22 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DocumentTypeEnum = void 0;
var DocumentTypeEnum;
(function (DocumentTypeEnum) {
    DocumentTypeEnum["SALES_INVOICE"] = "sales_invoice";
    DocumentTypeEnum["SALES_RETURN"] = "sales_return";
    DocumentTypeEnum["CREDIT_NOTE"] = "credit_note";
    DocumentTypeEnum["DEBIT_NOTE"] = "debit_note";
})(DocumentTypeEnum || (exports.DocumentTypeEnum = DocumentTypeEnum = {}));


/***/ }),
/* 23 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerOrderStatusEnum = void 0;
var DealerOrderStatusEnum;
(function (DealerOrderStatusEnum) {
    DealerOrderStatusEnum["HOLD"] = "H";
    DealerOrderStatusEnum["PENDING"] = "P";
    DealerOrderStatusEnum["APPROVED"] = "A";
    DealerOrderStatusEnum["REJECTED"] = "R";
})(DealerOrderStatusEnum || (exports.DealerOrderStatusEnum = DealerOrderStatusEnum = {}));


/***/ }),
/* 24 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SortOrder = void 0;
var SortOrder;
(function (SortOrder) {
    SortOrder["ASC"] = "ASC";
    SortOrder["DESC"] = "DESC";
})(SortOrder || (exports.SortOrder = SortOrder = {}));


/***/ }),
/* 25 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SyncRemarks = void 0;
var SyncRemarks;
(function (SyncRemarks) {
    SyncRemarks["UPLOAD"] = "UPLOAD";
    SyncRemarks["GET"] = "GET";
    SyncRemarks["DELETE"] = "DELETE";
    SyncRemarks["EDIT"] = "EDIT";
})(SyncRemarks || (exports.SyncRemarks = SyncRemarks = {}));


/***/ }),
/* 26 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SyncStatus = void 0;
var SyncStatus;
(function (SyncStatus) {
    SyncStatus["SUCCESS"] = "success";
    SyncStatus["FAILURE"] = "failure";
})(SyncStatus || (exports.SyncStatus = SyncStatus = {}));


/***/ }),
/* 27 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SyncTable = void 0;
var SyncTable;
(function (SyncTable) {
    SyncTable["COMPANY_MASTER"] = "CMP_MAST";
    SyncTable["DESIGN_MASTER"] = "DEG_MAST";
    SyncTable["DOCUMENT_PRINT"] = "DOC_PRINT";
    SyncTable["GRADE_MASTER"] = "GRD_MAST";
    SyncTable["ITEM_MASTER"] = "ITM_MAST";
    SyncTable["ITEM_HEAD"] = "ITM_MHED";
    SyncTable["ITEM_GROUP"] = "ITM_GRUP";
    SyncTable["HSN_MASTER"] = "HSN_MAST";
    SyncTable["LED_MASTER"] = "LED_MAST";
    SyncTable["LOT_MASTER"] = "LOT_MAST";
    SyncTable["OUTSTANDING_REPORT"] = "RPT_OS";
    SyncTable["PARTY"] = "REF_ADDR";
    SyncTable["PARTY_GROUP"] = "REF_GRUP";
    SyncTable["PARTY_MAPPING"] = "MAP_LDAD";
    SyncTable["PAYMENT_TERM"] = "PAY_TERM";
    SyncTable["SUB_GRADE"] = "SUB_GRAD";
    SyncTable["PRICE_LIST"] = "PRC_LIST";
    SyncTable["DELIVERY_ORDER"] = "DLR_SCHT";
    SyncTable["DEALER_ORDER"] = "DLR_ORDR";
})(SyncTable || (exports.SyncTable = SyncTable = {}));


/***/ }),
/* 28 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeliveryOrderStatusEnum = void 0;
var DeliveryOrderStatusEnum;
(function (DeliveryOrderStatusEnum) {
    DeliveryOrderStatusEnum["HOLD"] = "H";
    DeliveryOrderStatusEnum["PENDING"] = "P";
    DeliveryOrderStatusEnum["APPROVED"] = "A";
    DeliveryOrderStatusEnum["REJECTED"] = "R";
})(DeliveryOrderStatusEnum || (exports.DeliveryOrderStatusEnum = DeliveryOrderStatusEnum = {}));


/***/ }),
/* 29 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.WhatsAppParameterType = exports.WhatsAppComponentType = exports.WhatsAppTemplateName = void 0;
var WhatsAppTemplateName;
(function (WhatsAppTemplateName) {
    WhatsAppTemplateName["SUBSCRIPTION_ACTIVATED"] = "subscription_activated";
    WhatsAppTemplateName["DMS_ACCOUNT_APPROVED"] = "dms_account_approved";
    WhatsAppTemplateName["DMS_ACCOUNT_REJECTED"] = "dms_account_rejected";
    WhatsAppTemplateName["DMS_PRICE_LIST_UPLOAD"] = "dms_price_list_updated";
    WhatsAppTemplateName["DMS_NEW_DOCUMENTS_UPLOADED"] = "dms_new_documents_uploaded";
    WhatsAppTemplateName["DMS_COMPLAINT_CREATED"] = "dms_complaint_created";
    WhatsAppTemplateName["DMS_SUBSCRIPTION_ALLOTTED"] = "dms_subscription_allotted";
    WhatsAppTemplateName["DMS_COMPLAINT_STATUS_UPDATED"] = "dms_complaint_status_updated";
    WhatsAppTemplateName["DMS_DELIVERY_ORDER_CREATED"] = "dms_delivery_order_created";
    WhatsAppTemplateName["DMS_COMPLAINT_ACTION_UPDATED"] = "dms_complaint_action_updated";
})(WhatsAppTemplateName || (exports.WhatsAppTemplateName = WhatsAppTemplateName = {}));
var WhatsAppComponentType;
(function (WhatsAppComponentType) {
    WhatsAppComponentType["BODY"] = "body";
})(WhatsAppComponentType || (exports.WhatsAppComponentType = WhatsAppComponentType = {}));
var WhatsAppParameterType;
(function (WhatsAppParameterType) {
    WhatsAppParameterType["TEXT"] = "text";
})(WhatsAppParameterType || (exports.WhatsAppParameterType = WhatsAppParameterType = {}));


/***/ }),
/* 30 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(31), exports);
__exportStar(__webpack_require__(32), exports);
__exportStar(__webpack_require__(33), exports);
__exportStar(__webpack_require__(34), exports);
__exportStar(__webpack_require__(35), exports);
__exportStar(__webpack_require__(36), exports);
__exportStar(__webpack_require__(37), exports);
__exportStar(__webpack_require__(38), exports);
__exportStar(__webpack_require__(39), exports);


/***/ }),
/* 31 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 32 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 33 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 34 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 35 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 36 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 37 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 38 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 39 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 40 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerEntity = void 0;
const typeorm_1 = __webpack_require__(13);
let DealerEntity = class DealerEntity {
};
exports.DealerEntity = DealerEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'DLR_CODE', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], DealerEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_NAME', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], DealerEntity.prototype, "dealerName", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'GST_NMBR',
        type: 'varchar',
        length: 20,
        nullable: true,
        default: null,
    }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "gstNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_ADDR', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], DealerEntity.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_PHON', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], DealerEntity.prototype, "mobileNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CP_NAME', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], DealerEntity.prototype, "contactPerson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_WANO', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", String)
], DealerEntity.prototype, "whatsappNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_WANO_2', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "whatsappNumber2", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_WANO_3', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "whatsappNumber3", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_WANO_4', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "whatsappNumber4", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_WANO_5', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "whatsappNumber5", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_WANO_6', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "whatsappNumber6", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_WANO_7', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "whatsappNumber7", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_WANO_8', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "whatsappNumber8", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_WANO_9', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "whatsappNumber9", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_WANO_10', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "whatsappNumber10", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_EMID', type: 'varchar', unique: true }),
    __metadata("design:type", String)
], DealerEntity.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_PASS', type: 'varchar' }),
    __metadata("design:type", String)
], DealerEntity.prototype, "password", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'OTP_CODE', type: 'char', length: 6, nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "otpCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'OTP_EXPR_AT', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "otpExpiryAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_EMAIL_VRFD', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], DealerEntity.prototype, "isEmailVerified", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_PASS_CHNGD', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], DealerEntity.prototype, "isPasswordChanged", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EML_OTP_CODE', type: 'char', length: 6, nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "emailOtpCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EML_OTP_EXPR_AT', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], DealerEntity.prototype, "emailOtpExpiryAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_ACTIVE', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], DealerEntity.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODES', type: 'simple-array', nullable: true }),
    __metadata("design:type", Array)
], DealerEntity.prototype, "manufacturerCodes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BLG_PRTY_IDS', type: 'simple-array', nullable: true }),
    __metadata("design:type", Array)
], DealerEntity.prototype, "billingPartyIds", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CREATED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], DealerEntity.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'UPDATED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], DealerEntity.prototype, "updatedBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], DealerEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], DealerEntity.prototype, "updatedAt", void 0);
exports.DealerEntity = DealerEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'DLR_MAST' })
], DealerEntity);


/***/ }),
/* 41 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CompanyEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
let CompanyEntity = class CompanyEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.companyCode}`;
    }
};
exports.CompanyEntity = CompanyEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], CompanyEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], CompanyEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], CompanyEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_CODE', type: 'varchar', length: 6 }),
    __metadata("design:type", String)
], CompanyEntity.prototype, "companyCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_NAME', type: 'varchar', length: 150 }),
    __metadata("design:type", String)
], CompanyEntity.prototype, "companyName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'OFF_ADDR', type: 'varchar', length: 250, nullable: true }),
    __metadata("design:type", String)
], CompanyEntity.prototype, "officeAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'FAC_ADDR', type: 'varchar', length: 250, nullable: true }),
    __metadata("design:type", String)
], CompanyEntity.prototype, "factoryAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_VERS', type: 'varchar', length: 6, nullable: true }),
    __metadata("design:type", String)
], CompanyEntity.prototype, "companyVersion", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BUS_CODE', type: 'varchar', length: 2, nullable: true }),
    __metadata("design:type", String)
], CompanyEntity.prototype, "businessCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'OFF_PHON', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], CompanyEntity.prototype, "officePhone", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GST_NMBR', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", String)
], CompanyEntity.prototype, "gstNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_EMID', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], CompanyEntity.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], CompanyEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], CompanyEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CompanyEntity.prototype, "generateId", null);
exports.CompanyEntity = CompanyEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'CMP_MAST' })
], CompanyEntity);


/***/ }),
/* 42 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BillingPartyEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const billing_party_request_approval_entity_1 = __webpack_require__(43);
let BillingPartyEntity = class BillingPartyEntity {
};
exports.BillingPartyEntity = BillingPartyEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
    __metadata("design:type", Number)
], BillingPartyEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_CODE', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], BillingPartyEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PRTY_NAME', type: 'varchar', length: 150 }),
    __metadata("design:type", String)
], BillingPartyEntity.prototype, "partyName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GST_NMBR', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", Object)
], BillingPartyEntity.prototype, "gstNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PRTY_ADDR', type: 'varchar', length: 250, nullable: true }),
    __metadata("design:type", String)
], BillingPartyEntity.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PRTY_PHON', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", String)
], BillingPartyEntity.prototype, "mobileNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PRTY_EMID', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], BillingPartyEntity.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_ACTIVE', type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], BillingPartyEntity.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CREATED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], BillingPartyEntity.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'UPDATED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], BillingPartyEntity.prototype, "updatedBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], BillingPartyEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], BillingPartyEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => billing_party_request_approval_entity_1.BillingPartyRequestApprovalEntity, (approval) => approval.billingParty),
    __metadata("design:type", Array)
], BillingPartyEntity.prototype, "approvals", void 0);
exports.BillingPartyEntity = BillingPartyEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'BLG_PARTY_MAST' })
], BillingPartyEntity);


/***/ }),
/* 43 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BillingPartyRequestApprovalEntity = void 0;
const billing_party_approval_status_enum_1 = __webpack_require__(19);
const typeorm_1 = __webpack_require__(13);
const billing_party_entity_1 = __webpack_require__(42);
const manufacturer_entity_1 = __webpack_require__(12);
let BillingPartyRequestApprovalEntity = class BillingPartyRequestApprovalEntity {
};
exports.BillingPartyRequestApprovalEntity = BillingPartyRequestApprovalEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
    __metadata("design:type", Number)
], BillingPartyRequestApprovalEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BLG_PRTY_ID', type: 'int' }),
    __metadata("design:type", Number)
], BillingPartyRequestApprovalEntity.prototype, "billingPartyId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_CODE', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], BillingPartyRequestApprovalEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], BillingPartyRequestApprovalEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'APRVL_STAT',
        type: 'enum',
        default: billing_party_approval_status_enum_1.BillingPartyApprovalStatus.PENDING,
        enum: billing_party_approval_status_enum_1.BillingPartyApprovalStatus,
    }),
    __metadata("design:type", typeof (_a = typeof billing_party_approval_status_enum_1.BillingPartyApprovalStatus !== "undefined" && billing_party_approval_status_enum_1.BillingPartyApprovalStatus) === "function" ? _a : Object)
], BillingPartyRequestApprovalEntity.prototype, "approvalStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'REQ_REMARK', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", String)
], BillingPartyRequestApprovalEntity.prototype, "requestRemark", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'RJCT_REASON', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], BillingPartyRequestApprovalEntity.prototype, "rejectionReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'APPROVED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], BillingPartyRequestApprovalEntity.prototype, "approvedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'APPROVED_AT', type: 'datetime', nullable: true }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], BillingPartyRequestApprovalEntity.prototype, "approvedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'REJECTED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], BillingPartyRequestApprovalEntity.prototype, "rejectedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'REJECTED_AT', type: 'datetime', nullable: true }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], BillingPartyRequestApprovalEntity.prototype, "rejectedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CREATED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], BillingPartyRequestApprovalEntity.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'UPDATED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], BillingPartyRequestApprovalEntity.prototype, "updatedBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], BillingPartyRequestApprovalEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], BillingPartyRequestApprovalEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => billing_party_entity_1.BillingPartyEntity, (bp) => bp.approvals, {
        createForeignKeyConstraints: false,
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'BLG_PRTY_ID',
        referencedColumnName: 'id',
    }),
    __metadata("design:type", typeof (_f = typeof billing_party_entity_1.BillingPartyEntity !== "undefined" && billing_party_entity_1.BillingPartyEntity) === "function" ? _f : Object)
], BillingPartyRequestApprovalEntity.prototype, "billingParty", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({
        name: 'MNF_CODE',
        referencedColumnName: 'manufacturerCode',
    }),
    __metadata("design:type", typeof (_g = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _g : Object)
], BillingPartyRequestApprovalEntity.prototype, "manufacturer", void 0);
exports.BillingPartyRequestApprovalEntity = BillingPartyRequestApprovalEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'BLG_PRTY_REQ_APRVL' })
], BillingPartyRequestApprovalEntity);


/***/ }),
/* 44 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OrderConfigEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const interface_1 = __webpack_require__(30);
let OrderConfigEntity = class OrderConfigEntity {
};
exports.OrderConfigEntity = OrderConfigEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'MNF_CODE', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], OrderConfigEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'COMPANY', type: 'json' }),
    __metadata("design:type", typeof (_a = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _a : Object)
], OrderConfigEntity.prototype, "company", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ORDER_REF_NO', type: 'json' }),
    __metadata("design:type", typeof (_b = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _b : Object)
], OrderConfigEntity.prototype, "orderRefNo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PARTY_GROUP', type: 'json' }),
    __metadata("design:type", typeof (_c = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _c : Object)
], OrderConfigEntity.prototype, "partyGroup", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PARTY', type: 'json' }),
    __metadata("design:type", typeof (_d = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _d : Object)
], OrderConfigEntity.prototype, "party", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ADDRESS', type: 'json' }),
    __metadata("design:type", typeof (_e = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _e : Object)
], OrderConfigEntity.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITEM_NAME', type: 'json' }),
    __metadata("design:type", typeof (_f = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _f : Object)
], OrderConfigEntity.prototype, "itemName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LOT_NO', type: 'json' }),
    __metadata("design:type", typeof (_g = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _g : Object)
], OrderConfigEntity.prototype, "lotNo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRADE', type: 'json' }),
    __metadata("design:type", typeof (_h = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _h : Object)
], OrderConfigEntity.prototype, "grade", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SUB_GRADE', type: 'json' }),
    __metadata("design:type", typeof (_j = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _j : Object)
], OrderConfigEntity.prototype, "subGrade", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PIECES_BOX', type: 'json' }),
    __metadata("design:type", typeof (_k = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _k : Object)
], OrderConfigEntity.prototype, "pieceBox", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'QUANTITY', type: 'json' }),
    __metadata("design:type", typeof (_l = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _l : Object)
], OrderConfigEntity.prototype, "quantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'COPS_CHEESE', type: 'json' }),
    __metadata("design:type", typeof (_m = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _m : Object)
], OrderConfigEntity.prototype, "copsCheese", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'RATE', type: 'json' }),
    __metadata("design:type", typeof (_o = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _o : Object)
], OrderConfigEntity.prototype, "rate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'REMARK', type: 'json' }),
    __metadata("design:type", typeof (_p = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _p : Object)
], OrderConfigEntity.prototype, "remark", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DESIGN', type: 'json' }),
    __metadata("design:type", typeof (_q = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _q : Object)
], OrderConfigEntity.prototype, "design", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'COLOUR', type: 'json' }),
    __metadata("design:type", typeof (_r = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _r : Object)
], OrderConfigEntity.prototype, "colour", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SHADE', type: 'json' }),
    __metadata("design:type", typeof (_s = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _s : Object)
], OrderConfigEntity.prototype, "shade", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ENDS', type: 'json' }),
    __metadata("design:type", typeof (_t = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _t : Object)
], OrderConfigEntity.prototype, "ends", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'WIDTH', type: 'json' }),
    __metadata("design:type", typeof (_u = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _u : Object)
], OrderConfigEntity.prototype, "width", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LENGTH', type: 'json' }),
    __metadata("design:type", typeof (_v = typeof interface_1.OrderConfigField !== "undefined" && interface_1.OrderConfigField) === "function" ? _v : Object)
], OrderConfigEntity.prototype, "length", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CREATED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], OrderConfigEntity.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'UPDATED_BY', type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], OrderConfigEntity.prototype, "updatedBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_w = typeof Date !== "undefined" && Date) === "function" ? _w : Object)
], OrderConfigEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_x = typeof Date !== "undefined" && Date) === "function" ? _x : Object)
], OrderConfigEntity.prototype, "updatedAt", void 0);
exports.OrderConfigEntity = OrderConfigEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'ORDR_CONFIG' })
], OrderConfigEntity);


/***/ }),
/* 45 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.HsnEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
let HsnEntity = class HsnEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.hsnCode}`;
    }
};
exports.HsnEntity = HsnEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 21 }),
    __metadata("design:type", String)
], HsnEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], HsnEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], HsnEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'HSN_CODE', type: 'char', length: 10 }),
    __metadata("design:type", String)
], HsnEntity.prototype, "hsnCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'HSN_DESC', type: 'varchar', length: 200, nullable: true }),
    __metadata("design:type", String)
], HsnEntity.prototype, "hsnDescription", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'GST_RATE',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], HsnEntity.prototype, "gstRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'HSN_TYPE', type: 'char', length: 1, nullable: true }),
    __metadata("design:type", String)
], HsnEntity.prototype, "hsnType", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'GST_RAT1',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], HsnEntity.prototype, "gstRate1", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'GST_CESS',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], HsnEntity.prototype, "gstCess", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], HsnEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], HsnEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HsnEntity.prototype, "generateId", null);
exports.HsnEntity = HsnEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'HSN_MAST' })
], HsnEntity);


/***/ }),
/* 46 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ItemHeadEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
let ItemHeadEntity = class ItemHeadEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.itemHeadCode}`;
    }
};
exports.ItemHeadEntity = ItemHeadEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], ItemHeadEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], ItemHeadEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], ItemHeadEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IHD_CODE', type: 'char', length: 5 }),
    __metadata("design:type", String)
], ItemHeadEntity.prototype, "itemHeadCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IHD_NAME', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], ItemHeadEntity.prototype, "itemHeadName", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], ItemHeadEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], ItemHeadEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ItemHeadEntity.prototype, "generateId", null);
exports.ItemHeadEntity = ItemHeadEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'ITM_MHED' })
], ItemHeadEntity);


/***/ }),
/* 47 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ItemGroupEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const item_head_entity_1 = __webpack_require__(46);
let ItemGroupEntity = class ItemGroupEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.itemGroupCode}`;
    }
};
exports.ItemGroupEntity = ItemGroupEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], ItemGroupEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], ItemGroupEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], ItemGroupEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IGP_CODE', type: 'char', length: 5 }),
    __metadata("design:type", String)
], ItemGroupEntity.prototype, "itemGroupCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IGP_NAME', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], ItemGroupEntity.prototype, "itemGroupName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IHD_CODE', type: 'char', length: 5 }),
    __metadata("design:type", String)
], ItemGroupEntity.prototype, "itemHeadCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => item_head_entity_1.ItemHeadEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'IHD_CODE', referencedColumnName: 'itemHeadCode' }),
    __metadata("design:type", typeof (_b = typeof item_head_entity_1.ItemHeadEntity !== "undefined" && item_head_entity_1.ItemHeadEntity) === "function" ? _b : Object)
], ItemGroupEntity.prototype, "itemHead", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], ItemGroupEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], ItemGroupEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ItemGroupEntity.prototype, "generateId", null);
exports.ItemGroupEntity = ItemGroupEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'ITM_GRUP' })
], ItemGroupEntity);


/***/ }),
/* 48 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ItemEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const item_group_entity_1 = __webpack_require__(47);
const item_head_entity_1 = __webpack_require__(46);
const hsn_entity_1 = __webpack_require__(45);
let ItemEntity = class ItemEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.itemCode}`;
    }
};
exports.ItemEntity = ItemEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], ItemEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], ItemEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], ItemEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_CODE', type: 'char', length: 5 }),
    __metadata("design:type", String)
], ItemEntity.prototype, "itemCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_NAME', type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], ItemEntity.prototype, "itemName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IGP_CODE', type: 'char', length: 5 }),
    __metadata("design:type", String)
], ItemEntity.prototype, "itemGroupCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => item_group_entity_1.ItemGroupEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'IGP_CODE', referencedColumnName: 'itemGroupCode' }),
    __metadata("design:type", typeof (_b = typeof item_group_entity_1.ItemGroupEntity !== "undefined" && item_group_entity_1.ItemGroupEntity) === "function" ? _b : Object)
], ItemEntity.prototype, "itemGroup", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IHD_CODE', type: 'char', length: 5 }),
    __metadata("design:type", String)
], ItemEntity.prototype, "itemHeadCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => item_head_entity_1.ItemHeadEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'IHD_CODE', referencedColumnName: 'itemHeadCode' }),
    __metadata("design:type", typeof (_c = typeof item_head_entity_1.ItemHeadEntity !== "undefined" && item_head_entity_1.ItemHeadEntity) === "function" ? _c : Object)
], ItemEntity.prototype, "itemHead", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'HSN_CODE', type: 'char', length: 10, nullable: true }),
    __metadata("design:type", String)
], ItemEntity.prototype, "hsnCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => hsn_entity_1.HsnEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'HSN_CODE', referencedColumnName: 'hsnCode' }),
    __metadata("design:type", typeof (_d = typeof hsn_entity_1.HsnEntity !== "undefined" && hsn_entity_1.HsnEntity) === "function" ? _d : Object)
], ItemEntity.prototype, "hsn", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_UNIT', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], ItemEntity.prototype, "itemUnit", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_ACTIVE', type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ItemEntity.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], ItemEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_f = typeof Date !== "undefined" && Date) === "function" ? _f : Object)
], ItemEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ItemEntity.prototype, "generateId", null);
exports.ItemEntity = ItemEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'ITM_MAST' })
], ItemEntity);


/***/ }),
/* 49 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DesignEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
let DesignEntity = class DesignEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.designCode}`;
    }
};
exports.DesignEntity = DesignEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], DesignEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], DesignEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], DesignEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DEG_CODE', type: 'int' }),
    __metadata("design:type", Number)
], DesignEntity.prototype, "designCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DEG_DESC', type: 'varchar', length: 250 }),
    __metadata("design:type", String)
], DesignEntity.prototype, "designDescription", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'DEG_RATE',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DesignEntity.prototype, "designRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LST_DATE', type: 'date', nullable: true }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], DesignEntity.prototype, "lastDate", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], DesignEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], DesignEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DesignEntity.prototype, "generateId", null);
exports.DesignEntity = DesignEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'DEG_MAST' })
], DesignEntity);


/***/ }),
/* 50 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LotEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const item_entity_1 = __webpack_require__(48);
let LotEntity = class LotEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.lotNumber}`;
    }
};
exports.LotEntity = LotEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 40 }),
    __metadata("design:type", String)
], LotEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], LotEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], LotEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LOT_NMBR', type: 'varchar', length: 25 }),
    __metadata("design:type", String)
], LotEntity.prototype, "lotNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_CODE', type: 'varchar', length: 5 }),
    __metadata("design:type", String)
], LotEntity.prototype, "itemCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => item_entity_1.ItemEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'ITM_CODE', referencedColumnName: 'itemCode' }),
    __metadata("design:type", typeof (_b = typeof item_entity_1.ItemEntity !== "undefined" && item_entity_1.ItemEntity) === "function" ? _b : Object)
], LotEntity.prototype, "item", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_ACTIVE', type: 'boolean', default: true, nullable: true }),
    __metadata("design:type", Boolean)
], LotEntity.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], LotEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], LotEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LotEntity.prototype, "generateId", null);
exports.LotEntity = LotEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'LOT_MAST' })
], LotEntity);


/***/ }),
/* 51 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GradeEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
let GradeEntity = class GradeEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.gradeCode}`;
    }
};
exports.GradeEntity = GradeEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 30 }),
    __metadata("design:type", String)
], GradeEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], GradeEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], GradeEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRD_CODE', type: 'varchar', length: 15 }),
    __metadata("design:type", String)
], GradeEntity.prototype, "gradeCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRD_NAME', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], GradeEntity.prototype, "gradeName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IDX_DISP', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], GradeEntity.prototype, "displayIndex", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], GradeEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], GradeEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GradeEntity.prototype, "generateId", null);
exports.GradeEntity = GradeEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'GRD_MAST' })
], GradeEntity);


/***/ }),
/* 52 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SubGradeEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const grade_entity_1 = __webpack_require__(51);
let SubGradeEntity = class SubGradeEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.subGradeCode}_${this.gradeCode}`;
    }
};
exports.SubGradeEntity = SubGradeEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], SubGradeEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], SubGradeEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], SubGradeEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SUB_GCOD', type: 'int' }),
    __metadata("design:type", Number)
], SubGradeEntity.prototype, "subGradeCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRD_NAME', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], SubGradeEntity.prototype, "subGradeName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRD_CODE', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", String)
], SubGradeEntity.prototype, "gradeCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => grade_entity_1.GradeEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'GRD_CODE', referencedColumnName: 'gradeCode' }),
    __metadata("design:type", typeof (_b = typeof grade_entity_1.GradeEntity !== "undefined" && grade_entity_1.GradeEntity) === "function" ? _b : Object)
], SubGradeEntity.prototype, "grade", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'GRD_STWT',
        type: 'decimal',
        precision: 18,
        scale: 3,
        nullable: true,
    }),
    __metadata("design:type", Number)
], SubGradeEntity.prototype, "startWeight", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'GRD_ENWT',
        type: 'decimal',
        precision: 18,
        scale: 3,
        nullable: true,
    }),
    __metadata("design:type", Number)
], SubGradeEntity.prototype, "endWeight", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'RAT_DIFF',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], SubGradeEntity.prototype, "rateDifference", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IDX_DISP', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], SubGradeEntity.prototype, "displayIndex", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], SubGradeEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], SubGradeEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SubGradeEntity.prototype, "generateId", null);
exports.SubGradeEntity = SubGradeEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'SUB_GRAD' })
], SubGradeEntity);


/***/ }),
/* 53 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PriceListEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const item_entity_1 = __webpack_require__(48);
let PriceListEntity = class PriceListEntity {
};
exports.PriceListEntity = PriceListEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
    __metadata("design:type", Number)
], PriceListEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], PriceListEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], PriceListEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_CODE', type: 'char', length: 5 }),
    __metadata("design:type", String)
], PriceListEntity.prototype, "itemCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => item_entity_1.ItemEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'ITM_CODE', referencedColumnName: 'itemCode' }),
    __metadata("design:type", typeof (_b = typeof item_entity_1.ItemEntity !== "undefined" && item_entity_1.ItemEntity) === "function" ? _b : Object)
], PriceListEntity.prototype, "item", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_RATE', type: 'decimal', precision: 18, scale: 2 }),
    __metadata("design:type", Number)
], PriceListEntity.prototype, "itemRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EFF_DATE', type: 'datetime' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], PriceListEntity.prototype, "effectiveDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_GRAD', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], PriceListEntity.prototype, "gradeName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SUB_GCOD', type: 'int' }),
    __metadata("design:type", Number)
], PriceListEntity.prototype, "subGradeCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRD_NAME', type: 'varchar', length: 40 }),
    __metadata("design:type", String)
], PriceListEntity.prototype, "subGradeName", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], PriceListEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], PriceListEntity.prototype, "updatedAt", void 0);
exports.PriceListEntity = PriceListEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'PRC_LIST' })
], PriceListEntity);


/***/ }),
/* 54 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaymentTermEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
let PaymentTermEntity = class PaymentTermEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.paymentCode}`;
    }
};
exports.PaymentTermEntity = PaymentTermEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], PaymentTermEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], PaymentTermEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], PaymentTermEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PAY_CODE', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], PaymentTermEntity.prototype, "paymentCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PAY_NAME', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", String)
], PaymentTermEntity.prototype, "paymentName", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'PAY_PERC',
        type: 'decimal',
        precision: 9,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], PaymentTermEntity.prototype, "paymentPercentage", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PAY_TYPE', type: 'char', length: 1, nullable: true }),
    __metadata("design:type", String)
], PaymentTermEntity.prototype, "paymentType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DUE_DAYS', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], PaymentTermEntity.prototype, "dueDays", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], PaymentTermEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], PaymentTermEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PaymentTermEntity.prototype, "generateId", null);
exports.PaymentTermEntity = PaymentTermEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'PAY_TERM' })
], PaymentTermEntity);


/***/ }),
/* 55 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PartyGroupEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
let PartyGroupEntity = class PartyGroupEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.groupCode}`;
    }
};
exports.PartyGroupEntity = PartyGroupEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], PartyGroupEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], PartyGroupEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], PartyGroupEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRP_CODE', type: 'char', length: 4 }),
    __metadata("design:type", String)
], PartyGroupEntity.prototype, "groupCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRP_NAME', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], PartyGroupEntity.prototype, "groupName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PHO_NMBR', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], PartyGroupEntity.prototype, "phoneNumber", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], PartyGroupEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], PartyGroupEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PartyGroupEntity.prototype, "generateId", null);
exports.PartyGroupEntity = PartyGroupEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'REF_GRUP' })
], PartyGroupEntity);


/***/ }),
/* 56 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PartyEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
let PartyEntity = class PartyEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.partyCode}`;
    }
};
exports.PartyEntity = PartyEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], PartyEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], PartyEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], PartyEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ADR_CODE', type: 'varchar', length: 6 }),
    __metadata("design:type", String)
], PartyEntity.prototype, "partyCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ADR_NAME', type: 'varchar', length: 60 }),
    __metadata("design:type", String)
], PartyEntity.prototype, "partyName", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'ADR_DETA',
        type: 'varchar',
        length: 300,
        nullable: true,
        default: null,
    }),
    __metadata("design:type", Object)
], PartyEntity.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'PHO_NMBR',
        type: 'varchar',
        length: 50,
        nullable: true,
        default: null,
    }),
    __metadata("design:type", Object)
], PartyEntity.prototype, "phoneNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'GST_NMBR',
        type: 'varchar',
        length: 15,
        nullable: true,
        default: null,
    }),
    __metadata("design:type", Object)
], PartyEntity.prototype, "gstNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'PIN_CODE',
        type: 'varchar',
        length: 6,
        nullable: true,
        default: null,
    }),
    __metadata("design:type", Object)
], PartyEntity.prototype, "pinCode", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], PartyEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], PartyEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PartyEntity.prototype, "generateId", null);
exports.PartyEntity = PartyEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'REF_ADDR' })
], PartyEntity);


/***/ }),
/* 57 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PartyMappingEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const party_entity_1 = __webpack_require__(56);
const party_group_entity_1 = __webpack_require__(55);
const dealer_entity_1 = __webpack_require__(40);
let PartyMappingEntity = class PartyMappingEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.ledgerCode}_${this.partyCode}_${this.dealerCode}`;
    }
};
exports.PartyMappingEntity = PartyMappingEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 40 }),
    __metadata("design:type", String)
], PartyMappingEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], PartyMappingEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], PartyMappingEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_CODE', type: 'char', length: 6 }),
    __metadata("design:type", String)
], PartyMappingEntity.prototype, "ledgerCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ADR_CODE', type: 'char', length: 6 }),
    __metadata("design:type", String)
], PartyMappingEntity.prototype, "partyCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => party_entity_1.PartyEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'ADR_CODE', referencedColumnName: 'partyCode' }),
    __metadata("design:type", typeof (_b = typeof party_entity_1.PartyEntity !== "undefined" && party_entity_1.PartyEntity) === "function" ? _b : Object)
], PartyMappingEntity.prototype, "party", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRP_CODE', type: 'char', length: 6 }),
    __metadata("design:type", String)
], PartyMappingEntity.prototype, "groupCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => party_group_entity_1.PartyGroupEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'GRP_CODE', referencedColumnName: 'groupCode' }),
    __metadata("design:type", typeof (_c = typeof party_group_entity_1.PartyGroupEntity !== "undefined" && party_group_entity_1.PartyGroupEntity) === "function" ? _c : Object)
], PartyMappingEntity.prototype, "partyGroup", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_CODE', type: 'varchar', length: 6 }),
    __metadata("design:type", String)
], PartyMappingEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'DLR_CODE', referencedColumnName: 'dealerCode' }),
    __metadata("design:type", typeof (_d = typeof dealer_entity_1.DealerEntity !== "undefined" && dealer_entity_1.DealerEntity) === "function" ? _d : Object)
], PartyMappingEntity.prototype, "dealer", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], PartyMappingEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_f = typeof Date !== "undefined" && Date) === "function" ? _f : Object)
], PartyMappingEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PartyMappingEntity.prototype, "generateId", null);
exports.PartyMappingEntity = PartyMappingEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'MAP_LDAD' })
], PartyMappingEntity);


/***/ }),
/* 58 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerOrderEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const item_entity_1 = __webpack_require__(48);
const lot_entity_1 = __webpack_require__(50);
const grade_entity_1 = __webpack_require__(51);
const sub_grade_entity_1 = __webpack_require__(52);
const party_group_entity_1 = __webpack_require__(55);
const party_entity_1 = __webpack_require__(56);
const dealer_entity_1 = __webpack_require__(40);
const billing_party_entity_1 = __webpack_require__(42);
let DealerOrderEntity = class DealerOrderEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.orderNumber}`;
    }
};
exports.DealerOrderEntity = DealerOrderEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 40 }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], DealerOrderEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CUS_CODE', type: 'char', length: 6 }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'CUS_CODE', referencedColumnName: 'dealerCode' }),
    __metadata("design:type", typeof (_b = typeof dealer_entity_1.DealerEntity !== "undefined" && dealer_entity_1.DealerEntity) === "function" ? _b : Object)
], DealerOrderEntity.prototype, "dealer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BLG_PRTY_ID', type: 'int' }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "billingPartyId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => billing_party_entity_1.BillingPartyEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'BLG_PRTY_ID', referencedColumnName: 'id' }),
    __metadata("design:type", typeof (_c = typeof billing_party_entity_1.BillingPartyEntity !== "undefined" && billing_party_entity_1.BillingPartyEntity) === "function" ? _c : Object)
], DealerOrderEntity.prototype, "billingParty", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ORD_NMBR', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "orderNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ORD_DATE', type: 'date' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], DealerOrderEntity.prototype, "orderDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_CODE', type: 'char', length: 5 }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "itemCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => item_entity_1.ItemEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'ITM_CODE', referencedColumnName: 'itemCode' }),
    __metadata("design:type", typeof (_e = typeof item_entity_1.ItemEntity !== "undefined" && item_entity_1.ItemEntity) === "function" ? _e : Object)
], DealerOrderEntity.prototype, "item", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_LOTN', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "lotNumber", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => lot_entity_1.LotEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'ITM_LOTN', referencedColumnName: 'lotNumber' }),
    __metadata("design:type", typeof (_f = typeof lot_entity_1.LotEntity !== "undefined" && lot_entity_1.LotEntity) === "function" ? _f : Object)
], DealerOrderEntity.prototype, "lot", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_GRAD', type: 'varchar', length: 15 }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "itemGrade", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => grade_entity_1.GradeEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'ITM_GRAD', referencedColumnName: 'gradeCode' }),
    __metadata("design:type", typeof (_g = typeof grade_entity_1.GradeEntity !== "undefined" && grade_entity_1.GradeEntity) === "function" ? _g : Object)
], DealerOrderEntity.prototype, "grade", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SUB_GCOD', type: 'int' }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "subGradeCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => sub_grade_entity_1.SubGradeEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'SUB_GCOD', referencedColumnName: 'subGradeCode' }),
    __metadata("design:type", typeof (_h = typeof sub_grade_entity_1.SubGradeEntity !== "undefined" && sub_grade_entity_1.SubGradeEntity) === "function" ? _h : Object)
], DealerOrderEntity.prototype, "subGrade", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_PCES', type: 'int' }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "boxPieces", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_QNTY', type: 'decimal', precision: 18, scale: 3 }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "itemQuantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'COP_PCES', type: 'int' }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "copsPieces", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_RATE', type: 'decimal', precision: 18, scale: 2 }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "itemRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MRP_RATE', type: 'decimal', precision: 18, scale: 2 }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "mrpRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_AMNT', type: 'decimal', precision: 18, scale: 2 }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "itemAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'ENT_DATE',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    }),
    __metadata("design:type", typeof (_j = typeof Date !== "undefined" && Date) === "function" ? _j : Object)
], DealerOrderEntity.prototype, "entryDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ORD_STAT', type: 'char', length: 1 }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "orderStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'APP_DATE', type: 'datetime', nullable: true }),
    __metadata("design:type", typeof (_k = typeof Date !== "undefined" && Date) === "function" ? _k : Object)
], DealerOrderEntity.prototype, "approvalDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ORD_REMA', type: 'text' }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "orderRemark", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ORD_NMB1', type: 'int' }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "orderNumber1", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRP_CODE', type: 'char', length: 6, nullable: true }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "groupCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => party_group_entity_1.PartyGroupEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'GRP_CODE', referencedColumnName: 'groupCode' }),
    __metadata("design:type", typeof (_l = typeof party_group_entity_1.PartyGroupEntity !== "undefined" && party_group_entity_1.PartyGroupEntity) === "function" ? _l : Object)
], DealerOrderEntity.prototype, "partyGroup", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ADR_CODE', type: 'char', length: 6, nullable: true }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "partyCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => party_entity_1.PartyEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'ADR_CODE', referencedColumnName: 'partyCode' }),
    __metadata("design:type", typeof (_m = typeof party_entity_1.PartyEntity !== "undefined" && party_entity_1.PartyEntity) === "function" ? _m : Object)
], DealerOrderEntity.prototype, "party", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ORD_REFN', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "orderRefNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'APP_STAT', type: 'char', length: 1, nullable: true }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "approvalStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'APP_BYNM', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "approvedByName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'APP_QNTY', type: 'decimal', precision: 18, scale: 3 }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "approvedQuantity", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'AGE_PERC',
        type: 'decimal',
        precision: 18,
        scale: 2,
        default: 0.0,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "agePercentage", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_DEGN', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "itemDesign", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_COLN', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "itemColor", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SHD_NAME', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], DealerOrderEntity.prototype, "shadeName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BEM_ENDS', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "beamEnds", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'BEM_WDTH',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "beamWidth", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'BEM_LNTH',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DealerOrderEntity.prototype, "beamLength", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_o = typeof Date !== "undefined" && Date) === "function" ? _o : Object)
], DealerOrderEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_p = typeof Date !== "undefined" && Date) === "function" ? _p : Object)
], DealerOrderEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DealerOrderEntity.prototype, "generateId", null);
exports.DealerOrderEntity = DealerOrderEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'DLR_ORDR' })
], DealerOrderEntity);


/***/ }),
/* 59 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeliveryOrderEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const party_group_entity_1 = __webpack_require__(55);
const party_entity_1 = __webpack_require__(56);
const item_entity_1 = __webpack_require__(48);
const lot_entity_1 = __webpack_require__(50);
const grade_entity_1 = __webpack_require__(51);
const sub_grade_entity_1 = __webpack_require__(52);
const payment_term_entity_1 = __webpack_require__(54);
const dealer_entity_1 = __webpack_require__(40);
const billing_party_entity_1 = __webpack_require__(42);
let DeliveryOrderEntity = class DeliveryOrderEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.deliveryOrderNumber}`;
    }
};
exports.DeliveryOrderEntity = DeliveryOrderEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 40 }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], DeliveryOrderEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BLG_PRTY_ID', type: 'int' }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "billingPartyId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => billing_party_entity_1.BillingPartyEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'BLG_PRTY_ID', referencedColumnName: 'id' }),
    __metadata("design:type", typeof (_b = typeof billing_party_entity_1.BillingPartyEntity !== "undefined" && billing_party_entity_1.BillingPartyEntity) === "function" ? _b : Object)
], DeliveryOrderEntity.prototype, "billingParty", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BIL_DATE', type: 'datetime' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], DeliveryOrderEntity.prototype, "billDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BIL_NMBR', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "deliveryOrderNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRP_CODE', type: 'char', length: 4, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "groupCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => party_group_entity_1.PartyGroupEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'GRP_CODE', referencedColumnName: 'groupCode' }),
    __metadata("design:type", typeof (_d = typeof party_group_entity_1.PartyGroupEntity !== "undefined" && party_group_entity_1.PartyGroupEntity) === "function" ? _d : Object)
], DeliveryOrderEntity.prototype, "partyGroup", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ADR_CODE', type: 'char', length: 6, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "partyCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => party_entity_1.PartyEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'ADR_CODE', referencedColumnName: 'partyCode' }),
    __metadata("design:type", typeof (_e = typeof party_entity_1.PartyEntity !== "undefined" && party_entity_1.PartyEntity) === "function" ? _e : Object)
], DeliveryOrderEntity.prototype, "party", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_CODE', type: 'char', length: 5, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "itemCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => item_entity_1.ItemEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'ITM_CODE', referencedColumnName: 'itemCode' }),
    __metadata("design:type", typeof (_f = typeof item_entity_1.ItemEntity !== "undefined" && item_entity_1.ItemEntity) === "function" ? _f : Object)
], DeliveryOrderEntity.prototype, "item", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ORD_NMBR', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "orderNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ORD_DATE', type: 'datetime', nullable: true }),
    __metadata("design:type", typeof (_g = typeof Date !== "undefined" && Date) === "function" ? _g : Object)
], DeliveryOrderEntity.prototype, "orderDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'SCH_QNTY',
        type: 'decimal',
        precision: 18,
        scale: 3,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "quantity", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'BAL_QNTY',
        type: 'decimal',
        precision: 18,
        scale: 3,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "balanceQuantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SCH_PCES', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "boxPieces", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ORD_ID', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "orderId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'ORD_RATE',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "orderRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LOT_NMBR', type: 'varchar', length: 45, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "lotNumber", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => lot_entity_1.LotEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'LOT_NMBR', referencedColumnName: 'lotNumber' }),
    __metadata("design:type", typeof (_h = typeof lot_entity_1.LotEntity !== "undefined" && lot_entity_1.LotEntity) === "function" ? _h : Object)
], DeliveryOrderEntity.prototype, "lot", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_GRAD', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "itemGrade", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => grade_entity_1.GradeEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'ITM_GRAD', referencedColumnName: 'gradeCode' }),
    __metadata("design:type", typeof (_j = typeof grade_entity_1.GradeEntity !== "undefined" && grade_entity_1.GradeEntity) === "function" ? _j : Object)
], DeliveryOrderEntity.prototype, "grade", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'ITM_RATE',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "itemRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SUB_GCOD', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "subGradeCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => sub_grade_entity_1.SubGradeEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'SUB_GCOD', referencedColumnName: 'subGradeCode' }),
    __metadata("design:type", typeof (_k = typeof sub_grade_entity_1.SubGradeEntity !== "undefined" && sub_grade_entity_1.SubGradeEntity) === "function" ? _k : Object)
], DeliveryOrderEntity.prototype, "subGrade", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PAY_CODE', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "paymentCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => payment_term_entity_1.PaymentTermEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'PAY_CODE', referencedColumnName: 'paymentCode' }),
    __metadata("design:type", typeof (_l = typeof payment_term_entity_1.PaymentTermEntity !== "undefined" && payment_term_entity_1.PaymentTermEntity) === "function" ? _l : Object)
], DeliveryOrderEntity.prototype, "paymentTerm", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'COM_REQD', type: 'boolean', nullable: true }),
    __metadata("design:type", Boolean)
], DeliveryOrderEntity.prototype, "advancedReceived", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'APP_DATE', type: 'datetime', nullable: true }),
    __metadata("design:type", typeof (_m = typeof Date !== "undefined" && Date) === "function" ? _m : Object)
], DeliveryOrderEntity.prototype, "approvalDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'APP_BYNM', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "approvedByName", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'APP_QNTY',
        type: 'decimal',
        precision: 18,
        scale: 3,
        default: 0.0,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "approvedQuantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'APP_REMA', type: 'text', nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "approvalRemark", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BIL_REMA', type: 'text', nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "billRemark", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'COP_PCES', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "copsPieces", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PDS_COMP', type: 'char', length: 4, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "pdsCompany", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PDS_BRAN', type: 'char', length: 2, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "pdsBranch", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PDS_TRAN', type: 'char', length: 14, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "pdsTransaction", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'PDS_QNTY',
        type: 'decimal',
        precision: 18,
        scale: 3,
        default: 0.0,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "saleQuantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BIL_NMB1', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "billNumber1", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CLN_NMBR', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "challanNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CLN_DATE', type: 'datetime', nullable: true }),
    __metadata("design:type", typeof (_o = typeof Date !== "undefined" && Date) === "function" ? _o : Object)
], DeliveryOrderEntity.prototype, "challanDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'DSP_QNTY',
        type: 'decimal',
        precision: 18,
        scale: 3,
        default: 0.0,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "dspQuantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EWY_NMBR', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "ewayBillNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EWY_DATE', type: 'date', nullable: true }),
    __metadata("design:type", typeof (_p = typeof Date !== "undefined" && Date) === "function" ? _p : Object)
], DeliveryOrderEntity.prototype, "ewayBillDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'VEH_NMBR', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "vehicleNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LRN_NMBR', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "lrNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LRN_DATE', type: 'datetime', nullable: true }),
    __metadata("design:type", typeof (_q = typeof Date !== "undefined" && Date) === "function" ? _q : Object)
], DeliveryOrderEntity.prototype, "lrDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EIN_NMBR', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "eInvoiceNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CUS_CODE', type: 'char', length: 6 }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'CUS_CODE', referencedColumnName: 'dealerCode' }),
    __metadata("design:type", typeof (_r = typeof dealer_entity_1.DealerEntity !== "undefined" && dealer_entity_1.DealerEntity) === "function" ? _r : Object)
], DeliveryOrderEntity.prototype, "dealer", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'BAS_RATE',
        type: 'decimal',
        precision: 18,
        scale: 4,
        default: 0.0,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "basicRate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'MRP_RATE',
        type: 'decimal',
        precision: 18,
        scale: 4,
        default: 0.0,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "mrpRate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'SCH_RATE',
        type: 'decimal',
        precision: 18,
        scale: 4,
        default: 0.0,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DeliveryOrderEntity.prototype, "netRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'APP_STAT', type: 'varchar', length: 1, nullable: true }),
    __metadata("design:type", String)
], DeliveryOrderEntity.prototype, "approvalStatus", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_s = typeof Date !== "undefined" && Date) === "function" ? _s : Object)
], DeliveryOrderEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_t = typeof Date !== "undefined" && Date) === "function" ? _t : Object)
], DeliveryOrderEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DeliveryOrderEntity.prototype, "generateId", null);
exports.DeliveryOrderEntity = DeliveryOrderEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'DLR_SCHT' })
], DeliveryOrderEntity);


/***/ }),
/* 60 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AccountLedgerEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const company_entity_1 = __webpack_require__(41);
const dealer_entity_1 = __webpack_require__(40);
let AccountLedgerEntity = class AccountLedgerEntity {
};
exports.AccountLedgerEntity = AccountLedgerEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
    __metadata("design:type", Number)
], AccountLedgerEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], AccountLedgerEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_CODE', type: 'varchar', length: 10, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'DLR_CODE', referencedColumnName: 'dealerCode' }),
    __metadata("design:type", typeof (_b = typeof dealer_entity_1.DealerEntity !== "undefined" && dealer_entity_1.DealerEntity) === "function" ? _b : Object)
], AccountLedgerEntity.prototype, "dealer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_CODE', type: 'varchar', length: 6 }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "companyCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => company_entity_1.CompanyEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'CMP_CODE', referencedColumnName: 'companyCode' }),
    __metadata("design:type", typeof (_c = typeof company_entity_1.CompanyEntity !== "undefined" && company_entity_1.CompanyEntity) === "function" ? _c : Object)
], AccountLedgerEntity.prototype, "company", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BRN_CODE', type: 'char', length: 3, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "branchCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'TRN_CODE', type: 'varchar', length: 16 }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "transactionCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'TRN_SRNO', type: 'char', length: 2 }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "transactionSerialNo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'VOU_TYPE', type: 'varchar', length: 6, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "voucherType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'USR_CODE', type: 'varchar', length: 6, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "userCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_CODE', type: 'char', length: 6 }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "ledgerCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BOK_CODE', type: 'char', length: 6, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "bookCode", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'DBT_AMNT',
        type: 'decimal',
        precision: 18,
        scale: 2,
        default: 0.0,
    }),
    __metadata("design:type", Number)
], AccountLedgerEntity.prototype, "debitAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'CRD_AMNT',
        type: 'decimal',
        precision: 18,
        scale: 2,
        default: 0.0,
    }),
    __metadata("design:type", Number)
], AccountLedgerEntity.prototype, "creditAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'TRN_NARR', type: 'text', nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "transactionNarration", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BIL_NMBR', type: 'varchar', length: 25, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "billNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CHQ_NMBR', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "chequeNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LHD_CODE', type: 'char', length: 4, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "ledgerHeadCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'TRN_DATE', type: 'date' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], AccountLedgerEntity.prototype, "transactionDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_NAME', type: 'varchar', length: 150, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "companyName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_ADDR', type: 'varchar', length: 300, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "companyAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_GSTN', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "companyGstNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_PHON', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "companyPhone", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_NAME', type: 'varchar', length: 150, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "ledgerName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BOK_NAME', type: 'varchar', length: 150, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "bookName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LHD_NAME', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "ledgerHeadName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRP_NAME', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "groupName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRP_CODE', type: 'varchar', length: 6, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "groupCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_ADDR', type: 'varchar', length: 300, nullable: true }),
    __metadata("design:type", String)
], AccountLedgerEntity.prototype, "ledgerAddress", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], AccountLedgerEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_f = typeof Date !== "undefined" && Date) === "function" ? _f : Object)
], AccountLedgerEntity.prototype, "updatedAt", void 0);
exports.AccountLedgerEntity = AccountLedgerEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'ACC_CRDR' })
], AccountLedgerEntity);


/***/ }),
/* 61 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ComplaintEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const dealer_entity_1 = __webpack_require__(40);
const enum_1 = __webpack_require__(15);
const complaint_action_log_entity_1 = __webpack_require__(62);
let ComplaintEntity = class ComplaintEntity {
};
exports.ComplaintEntity = ComplaintEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
    __metadata("design:type", Number)
], ComplaintEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], ComplaintEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], ComplaintEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMPLN_NMBR', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], ComplaintEntity.prototype, "complaintNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMPLN_DATE', type: 'date' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], ComplaintEntity.prototype, "complaintDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMPLN_TIME', type: 'time', nullable: true }),
    __metadata("design:type", String)
], ComplaintEntity.prototype, "complaintTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMPLN_TYPE', type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], ComplaintEntity.prototype, "complaintType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMPLN_DESC', type: 'text', nullable: true }),
    __metadata("design:type", String)
], ComplaintEntity.prototype, "complaintDescription", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CP_NAME', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], ComplaintEntity.prototype, "concernPersonName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CON_NMBR', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], ComplaintEntity.prototype, "contactNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'REF_INVN', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], ComplaintEntity.prototype, "referenceInvoiceNo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'INV_DATE', type: 'date', nullable: true }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], ComplaintEntity.prototype, "invoiceDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_CODE', type: 'varchar', length: 10, nullable: true }),
    __metadata("design:type", String)
], ComplaintEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'DLR_CODE', referencedColumnName: 'dealerCode' }),
    __metadata("design:type", typeof (_d = typeof dealer_entity_1.DealerEntity !== "undefined" && dealer_entity_1.DealerEntity) === "function" ? _d : Object)
], ComplaintEntity.prototype, "dealer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_BY', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], ComplaintEntity.prototype, "complaintBy", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'CMP_STAT',
        type: 'enum',
        enum: enum_1.ComplaintStatusEnum,
        default: enum_1.ComplaintStatusEnum.PENDING,
    }),
    __metadata("design:type", typeof (_e = typeof enum_1.ComplaintStatusEnum !== "undefined" && enum_1.ComplaintStatusEnum) === "function" ? _e : Object)
], ComplaintEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CRT_BY', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], ComplaintEntity.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_f = typeof Date !== "undefined" && Date) === "function" ? _f : Object)
], ComplaintEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_g = typeof Date !== "undefined" && Date) === "function" ? _g : Object)
], ComplaintEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => complaint_action_log_entity_1.ComplaintActionLogEntity, (log) => log.complaint),
    __metadata("design:type", Array)
], ComplaintEntity.prototype, "actionLogs", void 0);
exports.ComplaintEntity = ComplaintEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'COMPLAINT' })
], ComplaintEntity);


/***/ }),
/* 62 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ComplaintActionLogEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const complaint_entity_1 = __webpack_require__(61);
let ComplaintActionLogEntity = class ComplaintActionLogEntity {
};
exports.ComplaintActionLogEntity = ComplaintActionLogEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
    __metadata("design:type", Number)
], ComplaintActionLogEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_ID', type: 'int' }),
    __metadata("design:type", Number)
], ComplaintActionLogEntity.prototype, "complaintId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => complaint_entity_1.ComplaintEntity, (complaint) => complaint.actionLogs, {
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'CMP_ID' }),
    __metadata("design:type", typeof (_a = typeof complaint_entity_1.ComplaintEntity !== "undefined" && complaint_entity_1.ComplaintEntity) === "function" ? _a : Object)
], ComplaintActionLogEntity.prototype, "complaint", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'FLW_DATE', type: 'date', nullable: true }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], ComplaintActionLogEntity.prototype, "followUpDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'FLW_BY', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], ComplaintActionLogEntity.prototype, "followUpBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CON_PRSN', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], ComplaintActionLogEntity.prototype, "contactPerson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ACTN_DESC', type: 'text', nullable: true }),
    __metadata("design:type", String)
], ComplaintActionLogEntity.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_VISIT', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ComplaintActionLogEntity.prototype, "isVisited", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'VST_DATE', type: 'date', nullable: true }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], ComplaintActionLogEntity.prototype, "visitedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'VST_DESC', type: 'text', nullable: true }),
    __metadata("design:type", String)
], ComplaintActionLogEntity.prototype, "visitDescription", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_CLOSE', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ComplaintActionLogEntity.prototype, "isClosingEntry", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CLS_REMA', type: 'text', nullable: true }),
    __metadata("design:type", String)
], ComplaintActionLogEntity.prototype, "closingRemark", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CLS_DATE', type: 'datetime', nullable: true }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], ComplaintActionLogEntity.prototype, "closingDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CLS_BY', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], ComplaintActionLogEntity.prototype, "closingBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], ComplaintActionLogEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_f = typeof Date !== "undefined" && Date) === "function" ? _f : Object)
], ComplaintActionLogEntity.prototype, "updatedAt", void 0);
exports.ComplaintActionLogEntity = ComplaintActionLogEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'COMPLAINT_ACTION_LOG' })
], ComplaintActionLogEntity);


/***/ }),
/* 63 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerRequestEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const dealer_entity_1 = __webpack_require__(40);
const enum_1 = __webpack_require__(15);
const interface_1 = __webpack_require__(30);
let DealerRequestEntity = class DealerRequestEntity {
};
exports.DealerRequestEntity = DealerRequestEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
    __metadata("design:type", Number)
], DealerRequestEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_CODE', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], DealerRequestEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'DLR_CODE', referencedColumnName: 'dealerCode' }),
    __metadata("design:type", typeof (_a = typeof dealer_entity_1.DealerEntity !== "undefined" && dealer_entity_1.DealerEntity) === "function" ? _a : Object)
], DealerRequestEntity.prototype, "dealer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], DealerRequestEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_b = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _b : Object)
], DealerRequestEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'REQ_STAT',
        type: 'enum',
        enum: enum_1.DealerStatusEnum,
        default: enum_1.DealerStatusEnum.PENDING,
    }),
    __metadata("design:type", typeof (_c = typeof enum_1.DealerStatusEnum !== "undefined" && enum_1.DealerStatusEnum) === "function" ? _c : Object)
], DealerRequestEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'REQ_DATE', type: 'datetime' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], DealerRequestEntity.prototype, "requestDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_PRMISN', type: 'json', nullable: true }),
    __metadata("design:type", typeof (_e = typeof interface_1.SubscriptionPermissions !== "undefined" && interface_1.SubscriptionPermissions) === "function" ? _e : Object)
], DealerRequestEntity.prototype, "permissions", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'RES_DATE', type: 'datetime', nullable: true }),
    __metadata("design:type", typeof (_f = typeof Date !== "undefined" && Date) === "function" ? _f : Object)
], DealerRequestEntity.prototype, "responseDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'RES_BY', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], DealerRequestEntity.prototype, "responseBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'REJ_REAS', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], DealerRequestEntity.prototype, "rejectionReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'REQ_REMA', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], DealerRequestEntity.prototype, "requestRemark", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_g = typeof Date !== "undefined" && Date) === "function" ? _g : Object)
], DealerRequestEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_h = typeof Date !== "undefined" && Date) === "function" ? _h : Object)
], DealerRequestEntity.prototype, "updatedAt", void 0);
exports.DealerRequestEntity = DealerRequestEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'DEALER_REQUEST' })
], DealerRequestEntity);


/***/ }),
/* 64 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DocumentEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const dealer_entity_1 = __webpack_require__(40);
const company_entity_1 = __webpack_require__(41);
const document_type_enum_1 = __webpack_require__(22);
let DocumentEntity = class DocumentEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.companyCode}_${this.branchCode}_${this.transactionCode}`;
    }
};
exports.DocumentEntity = DocumentEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar' }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], DocumentEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_CODE', type: 'char', length: 4 }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "companyCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => company_entity_1.CompanyEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'CMP_CODE', referencedColumnName: 'companyCode' }),
    __metadata("design:type", typeof (_b = typeof company_entity_1.CompanyEntity !== "undefined" && company_entity_1.CompanyEntity) === "function" ? _b : Object)
], DocumentEntity.prototype, "company", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BRN_CODE', type: 'char', length: 2 }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "branchCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'TRN_CODE', type: 'char', length: 14 }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "transactionCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BIL_DATE', type: 'datetime', nullable: true }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], DocumentEntity.prototype, "billDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BIL_NMBR', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "billNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_CODE', type: 'char', length: 6, nullable: true }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "ledgerCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BOK_CODE', type: 'char', length: 6, nullable: true }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "bookCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BIL_PCES', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], DocumentEntity.prototype, "billPieces", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'BIL_QNTY',
        type: 'decimal',
        precision: 18,
        scale: 3,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DocumentEntity.prototype, "billQuantity", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'BIL_NETA',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], DocumentEntity.prototype, "billNetAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_NAME', type: 'varchar', length: 250, nullable: true }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "ledgerName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BOK_NAME', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "bookName", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'DOC_TYPE',
        type: 'enum',
        enum: document_type_enum_1.DocumentTypeEnum,
        nullable: true,
    }),
    __metadata("design:type", typeof (_d = typeof document_type_enum_1.DocumentTypeEnum !== "undefined" && document_type_enum_1.DocumentTypeEnum) === "function" ? _d : Object)
], DocumentEntity.prototype, "documentType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CUS_CODE', type: 'char', length: 6, nullable: true }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'CUS_CODE', referencedColumnName: 'dealerCode' }),
    __metadata("design:type", typeof (_e = typeof dealer_entity_1.DealerEntity !== "undefined" && dealer_entity_1.DealerEntity) === "function" ? _e : Object)
], DocumentEntity.prototype, "dealer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_PHON', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "ledgerPhone", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DOC_NAME', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "documentName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BIL_FILE', type: 'varchar', length: 45, nullable: true }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "billFile", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GST_NMBR', type: 'varchar', length: 16, nullable: true }),
    __metadata("design:type", String)
], DocumentEntity.prototype, "gstNumber", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_f = typeof Date !== "undefined" && Date) === "function" ? _f : Object)
], DocumentEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_g = typeof Date !== "undefined" && Date) === "function" ? _g : Object)
], DocumentEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DocumentEntity.prototype, "generateId", null);
exports.DocumentEntity = DocumentEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'DOC_PRINT' })
], DocumentEntity);


/***/ }),
/* 65 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SyncStatusEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
let SyncStatusEntity = class SyncStatusEntity {
};
exports.SyncStatusEntity = SyncStatusEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
    __metadata("design:type", Number)
], SyncStatusEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], SyncStatusEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'TBL_NAME', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], SyncStatusEntity.prototype, "tableName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LAST_SYNC', type: 'datetime', nullable: true }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], SyncStatusEntity.prototype, "lastSyncAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SYNC_STATUS', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], SyncStatusEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'REMARKS', type: 'text', nullable: true }),
    __metadata("design:type", String)
], SyncStatusEntity.prototype, "remarks", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, {
        createForeignKeyConstraints: false,
    }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_b = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _b : Object)
], SyncStatusEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], SyncStatusEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], SyncStatusEntity.prototype, "updatedAt", void 0);
exports.SyncStatusEntity = SyncStatusEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'SYNC_STATUS' })
], SyncStatusEntity);


/***/ }),
/* 66 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OutstandingFormatEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const dealer_entity_1 = __webpack_require__(40);
let OutstandingFormatEntity = class OutstandingFormatEntity {
};
exports.OutstandingFormatEntity = OutstandingFormatEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
    __metadata("design:type", Number)
], OutstandingFormatEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], OutstandingFormatEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], OutstandingFormatEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_CODE', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], OutstandingFormatEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'DLR_CODE', referencedColumnName: 'dealerCode' }),
    __metadata("design:type", typeof (_b = typeof dealer_entity_1.DealerEntity !== "undefined" && dealer_entity_1.DealerEntity) === "function" ? _b : Object)
], OutstandingFormatEntity.prototype, "dealer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'FMT_NAME', type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], OutstandingFormatEntity.prototype, "formatName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'FMT_COLS', type: 'json' }),
    __metadata("design:type", Array)
], OutstandingFormatEntity.prototype, "formatColumns", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRP_COLS', type: 'json', nullable: true }),
    __metadata("design:type", Array)
], OutstandingFormatEntity.prototype, "groupByColumns", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_DEFAULT', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], OutstandingFormatEntity.prototype, "isDefault", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_ACTIVE', type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], OutstandingFormatEntity.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CREATED_BY', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], OutstandingFormatEntity.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'UPDATED_BY', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], OutstandingFormatEntity.prototype, "updatedBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], OutstandingFormatEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], OutstandingFormatEntity.prototype, "updatedAt", void 0);
exports.OutstandingFormatEntity = OutstandingFormatEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'OUTSTANDING_FORMAT' })
], OutstandingFormatEntity);


/***/ }),
/* 67 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OutstandingEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
const dealer_entity_1 = __webpack_require__(40);
let OutstandingEntity = class OutstandingEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.companyCode}_${this.branchCode}_${this.transactionCode}`;
    }
};
exports.OutstandingEntity = OutstandingEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], OutstandingEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_CODE', type: 'varchar', length: 10, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "companyCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BRN_CODE', type: 'char', length: 2, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "branchCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'TRN_CODE', type: 'varchar', length: 14, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "transactionCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BIL_DATE', type: 'date', nullable: true }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], OutstandingEntity.prototype, "billDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'BIL_NMBR', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "billNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'BIL_NETA',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], OutstandingEntity.prototype, "netAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DUE_DAYS', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], OutstandingEntity.prototype, "creditDays", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DUE_DATE', type: 'date', nullable: true }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], OutstandingEntity.prototype, "dueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'TOT_RAMT',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], OutstandingEntity.prototype, "totalReceiptAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'BALANCE',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], OutstandingEntity.prototype, "dueAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CUS_CODE', type: 'char', length: 6, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'CUS_CODE', referencedColumnName: 'dealerCode' }),
    __metadata("design:type", typeof (_d = typeof dealer_entity_1.DealerEntity !== "undefined" && dealer_entity_1.DealerEntity) === "function" ? _d : Object)
], OutstandingEntity.prototype, "dealer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EMP_NAME', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "collectionMan", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_NAME', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "partyName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ARE_NAME', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "areaName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'AGE_NAME', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "agentName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRP_NAME', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "groupName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_PHON', type: 'varchar', length: 13, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "partyPhone", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'AGE_PHON', type: 'varchar', length: 13, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "agentPhone", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_ALIS', type: 'varchar', length: 30, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "companyAlias", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'OFF_ADDR', type: 'varchar', length: 250, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "officeAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLY_NAME', type: 'varchar', length: 150, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "deliveryPartyName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLY_ADDR', type: 'varchar', length: 250, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "deliveryAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SAL_MANS', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "salesMan", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'BIL_QNTY',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], OutstandingEntity.prototype, "quantity", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'INT_RATE',
        type: 'decimal',
        precision: 18,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Number)
], OutstandingEntity.prototype, "interestRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GST_NMBR', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "gstNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_CODE', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "partyCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ITM_DEGN', type: 'varchar', length: 40, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "brandDesign", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CMP_NAME', type: 'varchar', length: 150, nullable: true }),
    __metadata("design:type", String)
], OutstandingEntity.prototype, "companyName", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], OutstandingEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_f = typeof Date !== "undefined" && Date) === "function" ? _f : Object)
], OutstandingEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OutstandingEntity.prototype, "generateId", null);
exports.OutstandingEntity = OutstandingEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'RPT_OS' })
], OutstandingEntity);


/***/ }),
/* 68 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SubscriptionDealerEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const subscription_entity_1 = __webpack_require__(14);
const dealer_entity_1 = __webpack_require__(40);
const manufacturer_entity_1 = __webpack_require__(12);
let SubscriptionDealerEntity = class SubscriptionDealerEntity {
};
exports.SubscriptionDealerEntity = SubscriptionDealerEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
    __metadata("design:type", Number)
], SubscriptionDealerEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SUBS_CODE', type: 'varchar', length: 8 }),
    __metadata("design:type", String)
], SubscriptionDealerEntity.prototype, "subscriptionCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 8 }),
    __metadata("design:type", String)
], SubscriptionDealerEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DLR_CODE', type: 'varchar', length: 8 }),
    __metadata("design:type", String)
], SubscriptionDealerEntity.prototype, "dealerCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IS_ACTIVE_IN_SUBS', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], SubscriptionDealerEntity.prototype, "isActiveInSubscription", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => subscription_entity_1.SubscriptionEntity, {
        createForeignKeyConstraints: false,
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'SUBS_CODE',
        referencedColumnName: 'subscriptionCode',
    }),
    __metadata("design:type", typeof (_a = typeof subscription_entity_1.SubscriptionEntity !== "undefined" && subscription_entity_1.SubscriptionEntity) === "function" ? _a : Object)
], SubscriptionDealerEntity.prototype, "subscription", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, {
        createForeignKeyConstraints: false,
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'MNF_CODE',
        referencedColumnName: 'manufacturerCode',
    }),
    __metadata("design:type", typeof (_b = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _b : Object)
], SubscriptionDealerEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, {
        createForeignKeyConstraints: false,
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'DLR_CODE',
        referencedColumnName: 'dealerCode',
    }),
    __metadata("design:type", typeof (_c = typeof dealer_entity_1.DealerEntity !== "undefined" && dealer_entity_1.DealerEntity) === "function" ? _c : Object)
], SubscriptionDealerEntity.prototype, "dealer", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], SubscriptionDealerEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], SubscriptionDealerEntity.prototype, "updatedAt", void 0);
exports.SubscriptionDealerEntity = SubscriptionDealerEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'SUBS_DLR' })
], SubscriptionDealerEntity);


/***/ }),
/* 69 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LedMasterEntity = void 0;
const typeorm_1 = __webpack_require__(13);
const manufacturer_entity_1 = __webpack_require__(12);
let LedMasterEntity = class LedMasterEntity {
    generateId() {
        this.id = `${this.manufacturerCode}_${this.ledCode}`;
    }
};
exports.LedMasterEntity = LedMasterEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "manufacturerCode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, { createForeignKeyConstraints: false }),
    (0, typeorm_1.JoinColumn)({ name: 'MNF_CODE', referencedColumnName: 'manufacturerCode' }),
    __metadata("design:type", typeof (_a = typeof manufacturer_entity_1.ManufacturerEntity !== "undefined" && manufacturer_entity_1.ManufacturerEntity) === "function" ? _a : Object)
], LedMasterEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_CODE', type: 'char', length: 6 }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "ledCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_NAME', type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "ledName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LHD_CODE', type: 'char', length: 3 }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "ledgerHeadCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'OFF_ADDR', type: 'varchar', length: 200, nullable: true }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "officeAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GST_NMBR', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "gstNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LED_PANN', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "panNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'GRP_CODE', type: 'char', length: 4, nullable: true }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "groupCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CRE_DAYS', type: 'int' }),
    __metadata("design:type", Number)
], LedMasterEntity.prototype, "creditDays", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CRE_LIMI', type: 'int' }),
    __metadata("design:type", Number)
], LedMasterEntity.prototype, "creditLimit", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EMA_ADDR', type: 'varchar', length: 200, nullable: true }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "emailAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'CON_PERS', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "contactPerson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ARE_CODE', type: 'char', length: 4, nullable: true }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "areaCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'MOB_NMBR', type: 'varchar', length: 40, nullable: true }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "mobileNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'OFF_NMBR', type: 'varchar', length: 40, nullable: true }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "officeNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EMP_CODE', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], LedMasterEntity.prototype, "employeeCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'FLD_NAME', type: 'varchar', length: 15, nullable: true }),
    __metadata("design:type", String)
], LedMasterEntity.prototype, "fieldName", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], LedMasterEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], LedMasterEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LedMasterEntity.prototype, "generateId", null);
exports.LedMasterEntity = LedMasterEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'LED_MAST' })
], LedMasterEntity);


/***/ }),
/* 70 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(71), exports);
__exportStar(__webpack_require__(73), exports);
__exportStar(__webpack_require__(74), exports);
__exportStar(__webpack_require__(75), exports);
__exportStar(__webpack_require__(76), exports);
__exportStar(__webpack_require__(77), exports);
__exportStar(__webpack_require__(78), exports);
__exportStar(__webpack_require__(79), exports);
__exportStar(__webpack_require__(80), exports);
__exportStar(__webpack_require__(81), exports);
__exportStar(__webpack_require__(82), exports);
__exportStar(__webpack_require__(83), exports);
__exportStar(__webpack_require__(84), exports);
__exportStar(__webpack_require__(85), exports);
__exportStar(__webpack_require__(86), exports);
__exportStar(__webpack_require__(87), exports);
__exportStar(__webpack_require__(88), exports);
__exportStar(__webpack_require__(89), exports);
__exportStar(__webpack_require__(90), exports);
__exportStar(__webpack_require__(91), exports);
__exportStar(__webpack_require__(92), exports);
__exportStar(__webpack_require__(93), exports);
__exportStar(__webpack_require__(94), exports);
__exportStar(__webpack_require__(95), exports);
__exportStar(__webpack_require__(96), exports);
__exportStar(__webpack_require__(97), exports);
__exportStar(__webpack_require__(98), exports);
__exportStar(__webpack_require__(99), exports);
__exportStar(__webpack_require__(100), exports);
__exportStar(__webpack_require__(101), exports);
__exportStar(__webpack_require__(102), exports);
__exportStar(__webpack_require__(103), exports);


/***/ }),
/* 71 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ManufacturerRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let ManufacturerRepository = class ManufacturerRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.ManufacturerEntity, dataSource.createEntityManager());
    }
};
exports.ManufacturerRepository = ManufacturerRepository;
exports.ManufacturerRepository = ManufacturerRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], ManufacturerRepository);


/***/ }),
/* 72 */
/***/ ((module) => {

module.exports = require("@nestjs/common/decorators");

/***/ }),
/* 73 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SubscriptionRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let SubscriptionRepository = class SubscriptionRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.SubscriptionEntity, dataSource.createEntityManager());
    }
};
exports.SubscriptionRepository = SubscriptionRepository;
exports.SubscriptionRepository = SubscriptionRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], SubscriptionRepository);


/***/ }),
/* 74 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let DealerRepository = class DealerRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.DealerEntity, dataSource.createEntityManager());
    }
};
exports.DealerRepository = DealerRepository;
exports.DealerRepository = DealerRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], DealerRepository);


/***/ }),
/* 75 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CompanyRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let CompanyRepository = class CompanyRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.CompanyEntity, dataSource.createEntityManager());
    }
};
exports.CompanyRepository = CompanyRepository;
exports.CompanyRepository = CompanyRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], CompanyRepository);


/***/ }),
/* 76 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OrderConfigRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let OrderConfigRepository = class OrderConfigRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.OrderConfigEntity, dataSource.createEntityManager());
    }
};
exports.OrderConfigRepository = OrderConfigRepository;
exports.OrderConfigRepository = OrderConfigRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], OrderConfigRepository);


/***/ }),
/* 77 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BillingPartyRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const billing_party_entity_1 = __webpack_require__(42);
let BillingPartyRepository = class BillingPartyRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(billing_party_entity_1.BillingPartyEntity, dataSource.createEntityManager());
    }
};
exports.BillingPartyRepository = BillingPartyRepository;
exports.BillingPartyRepository = BillingPartyRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], BillingPartyRepository);


/***/ }),
/* 78 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BillingPartyRequestApprovalRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const billing_party_request_approval_entity_1 = __webpack_require__(43);
let BillingPartyRequestApprovalRepository = class BillingPartyRequestApprovalRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(billing_party_request_approval_entity_1.BillingPartyRequestApprovalEntity, dataSource.createEntityManager());
    }
};
exports.BillingPartyRequestApprovalRepository = BillingPartyRequestApprovalRepository;
exports.BillingPartyRequestApprovalRepository = BillingPartyRequestApprovalRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], BillingPartyRequestApprovalRepository);


/***/ }),
/* 79 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.HsnRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let HsnRepository = class HsnRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.HsnEntity, dataSource.createEntityManager());
    }
};
exports.HsnRepository = HsnRepository;
exports.HsnRepository = HsnRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], HsnRepository);


/***/ }),
/* 80 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ItemHeadRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let ItemHeadRepository = class ItemHeadRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.ItemHeadEntity, dataSource.createEntityManager());
    }
};
exports.ItemHeadRepository = ItemHeadRepository;
exports.ItemHeadRepository = ItemHeadRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], ItemHeadRepository);


/***/ }),
/* 81 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ItemGroupRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let ItemGroupRepository = class ItemGroupRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.ItemGroupEntity, dataSource.createEntityManager());
    }
};
exports.ItemGroupRepository = ItemGroupRepository;
exports.ItemGroupRepository = ItemGroupRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], ItemGroupRepository);


/***/ }),
/* 82 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ItemRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let ItemRepository = class ItemRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.ItemEntity, dataSource.createEntityManager());
    }
};
exports.ItemRepository = ItemRepository;
exports.ItemRepository = ItemRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], ItemRepository);


/***/ }),
/* 83 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DesignRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let DesignRepository = class DesignRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.DesignEntity, dataSource.createEntityManager());
    }
};
exports.DesignRepository = DesignRepository;
exports.DesignRepository = DesignRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], DesignRepository);


/***/ }),
/* 84 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LotRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let LotRepository = class LotRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.LotEntity, dataSource.createEntityManager());
    }
};
exports.LotRepository = LotRepository;
exports.LotRepository = LotRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], LotRepository);


/***/ }),
/* 85 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GradeRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let GradeRepository = class GradeRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.GradeEntity, dataSource.createEntityManager());
    }
};
exports.GradeRepository = GradeRepository;
exports.GradeRepository = GradeRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], GradeRepository);


/***/ }),
/* 86 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SubGradeRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let SubGradeRepository = class SubGradeRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.SubGradeEntity, dataSource.createEntityManager());
    }
};
exports.SubGradeRepository = SubGradeRepository;
exports.SubGradeRepository = SubGradeRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], SubGradeRepository);


/***/ }),
/* 87 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PriceListRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let PriceListRepository = class PriceListRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.PriceListEntity, dataSource.createEntityManager());
    }
};
exports.PriceListRepository = PriceListRepository;
exports.PriceListRepository = PriceListRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], PriceListRepository);


/***/ }),
/* 88 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaymentTermRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let PaymentTermRepository = class PaymentTermRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.PaymentTermEntity, dataSource.createEntityManager());
    }
};
exports.PaymentTermRepository = PaymentTermRepository;
exports.PaymentTermRepository = PaymentTermRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], PaymentTermRepository);


/***/ }),
/* 89 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PartyGroupRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let PartyGroupRepository = class PartyGroupRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.PartyGroupEntity, dataSource.createEntityManager());
    }
};
exports.PartyGroupRepository = PartyGroupRepository;
exports.PartyGroupRepository = PartyGroupRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], PartyGroupRepository);


/***/ }),
/* 90 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PartyRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let PartyRepository = class PartyRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.PartyEntity, dataSource.createEntityManager());
    }
};
exports.PartyRepository = PartyRepository;
exports.PartyRepository = PartyRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], PartyRepository);


/***/ }),
/* 91 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PartyMappingRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let PartyMappingRepository = class PartyMappingRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.PartyMappingEntity, dataSource.createEntityManager());
    }
};
exports.PartyMappingRepository = PartyMappingRepository;
exports.PartyMappingRepository = PartyMappingRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], PartyMappingRepository);


/***/ }),
/* 92 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerOrderRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let DealerOrderRepository = class DealerOrderRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.DealerOrderEntity, dataSource.createEntityManager());
    }
};
exports.DealerOrderRepository = DealerOrderRepository;
exports.DealerOrderRepository = DealerOrderRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], DealerOrderRepository);


/***/ }),
/* 93 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeliveryOrderRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let DeliveryOrderRepository = class DeliveryOrderRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.DeliveryOrderEntity, dataSource.createEntityManager());
    }
};
exports.DeliveryOrderRepository = DeliveryOrderRepository;
exports.DeliveryOrderRepository = DeliveryOrderRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], DeliveryOrderRepository);


/***/ }),
/* 94 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AccountLedgerRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let AccountLedgerRepository = class AccountLedgerRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.AccountLedgerEntity, dataSource.createEntityManager());
    }
};
exports.AccountLedgerRepository = AccountLedgerRepository;
exports.AccountLedgerRepository = AccountLedgerRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], AccountLedgerRepository);


/***/ }),
/* 95 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ComplaintRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let ComplaintRepository = class ComplaintRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.ComplaintEntity, dataSource.createEntityManager());
    }
};
exports.ComplaintRepository = ComplaintRepository;
exports.ComplaintRepository = ComplaintRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], ComplaintRepository);


/***/ }),
/* 96 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ComplaintActionLogRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let ComplaintActionLogRepository = class ComplaintActionLogRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.ComplaintActionLogEntity, dataSource.createEntityManager());
    }
};
exports.ComplaintActionLogRepository = ComplaintActionLogRepository;
exports.ComplaintActionLogRepository = ComplaintActionLogRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], ComplaintActionLogRepository);


/***/ }),
/* 97 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerRequestRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let DealerRequestRepository = class DealerRequestRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.DealerRequestEntity, dataSource.createEntityManager());
    }
};
exports.DealerRequestRepository = DealerRequestRepository;
exports.DealerRequestRepository = DealerRequestRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], DealerRequestRepository);


/***/ }),
/* 98 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DocumentRepository = void 0;
const common_1 = __webpack_require__(3);
const typeorm_1 = __webpack_require__(13);
const entities_1 = __webpack_require__(11);
let DocumentRepository = class DocumentRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.DocumentEntity, dataSource.createEntityManager());
        this.dataSource = dataSource;
    }
};
exports.DocumentRepository = DocumentRepository;
exports.DocumentRepository = DocumentRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], DocumentRepository);


/***/ }),
/* 99 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SyncStatusRepository = void 0;
const common_1 = __webpack_require__(3);
const typeorm_1 = __webpack_require__(13);
const entities_1 = __webpack_require__(11);
let SyncStatusRepository = class SyncStatusRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.SyncStatusEntity, dataSource.createEntityManager());
        this.dataSource = dataSource;
    }
};
exports.SyncStatusRepository = SyncStatusRepository;
exports.SyncStatusRepository = SyncStatusRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], SyncStatusRepository);


/***/ }),
/* 100 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OutstandingFormatRepository = void 0;
const common_1 = __webpack_require__(3);
const typeorm_1 = __webpack_require__(13);
const entities_1 = __webpack_require__(11);
let OutstandingFormatRepository = class OutstandingFormatRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.OutstandingFormatEntity, dataSource.createEntityManager());
        this.dataSource = dataSource;
    }
};
exports.OutstandingFormatRepository = OutstandingFormatRepository;
exports.OutstandingFormatRepository = OutstandingFormatRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], OutstandingFormatRepository);


/***/ }),
/* 101 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OutstandingRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let OutstandingRepository = class OutstandingRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.OutstandingEntity, dataSource.createEntityManager());
    }
};
exports.OutstandingRepository = OutstandingRepository;
exports.OutstandingRepository = OutstandingRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], OutstandingRepository);


/***/ }),
/* 102 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SubscriptionDealerRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let SubscriptionDealerRepository = class SubscriptionDealerRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.SubscriptionDealerEntity, dataSource.createEntityManager());
    }
};
exports.SubscriptionDealerRepository = SubscriptionDealerRepository;
exports.SubscriptionDealerRepository = SubscriptionDealerRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], SubscriptionDealerRepository);


/***/ }),
/* 103 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LedMasterRepository = void 0;
const typeorm_1 = __webpack_require__(13);
const decorators_1 = __webpack_require__(72);
const entities_1 = __webpack_require__(11);
let LedMasterRepository = class LedMasterRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(entities_1.LedMasterEntity, dataSource.createEntityManager());
    }
};
exports.LedMasterRepository = LedMasterRepository;
exports.LedMasterRepository = LedMasterRepository = __decorate([
    (0, decorators_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_1.DataSource !== "undefined" && typeorm_1.DataSource) === "function" ? _a : Object])
], LedMasterRepository);


/***/ }),
/* 104 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LoggerModule = void 0;
const common_1 = __webpack_require__(3);
const fileLogger_1 = __webpack_require__(105);
let LoggerModule = class LoggerModule {
};
exports.LoggerModule = LoggerModule;
exports.LoggerModule = LoggerModule = __decorate([
    (0, common_1.Module)({
        providers: [fileLogger_1.FileLogger],
        exports: [fileLogger_1.FileLogger],
    })
], LoggerModule);


/***/ }),
/* 105 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FileLogger = void 0;
const common_1 = __webpack_require__(3);
const winston = __importStar(__webpack_require__(106));
__webpack_require__(107);
let FileLogger = class FileLogger {
    constructor() {
        this.logger = winston.createLogger({
            level: 'info',
            format: winston.format.combine(winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), winston.format.printf(({ timestamp, level, message }) => {
                return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
            })),
            transports: [
                new winston.transports.DailyRotateFile({
                    dirname: 'logs',
                    filename: 'app-%DATE%.log',
                    datePattern: 'YYYY-MM-DD',
                    maxSize: '10m',
                    maxFiles: '60d',
                }),
                new winston.transports.Console({
                    format: winston.format.combine(winston.format.colorize(), winston.format.printf(({ level, message }) => {
                        return `${level}: ${message}`;
                    })),
                }),
            ],
        });
    }
    log(message) {
        this.logger.info(message);
    }
    error(message, trace) {
        this.logger.error(`${message}${trace ? '\nTrace: ' + trace : ''}`);
    }
    warn(message) {
        this.logger.warn(message);
    }
    debug(message) {
        this.logger.debug(message);
    }
};
exports.FileLogger = FileLogger;
exports.FileLogger = FileLogger = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], FileLogger);


/***/ }),
/* 106 */
/***/ ((module) => {

module.exports = require("winston");

/***/ }),
/* 107 */
/***/ ((module) => {

module.exports = require("winston-daily-rotate-file");

/***/ }),
/* 108 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ConfigurationModule = void 0;
const common_1 = __webpack_require__(3);
const config_1 = __webpack_require__(9);
const configuration_1 = __webpack_require__(109);
let ConfigurationModule = class ConfigurationModule {
};
exports.ConfigurationModule = ConfigurationModule;
exports.ConfigurationModule = ConfigurationModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                cache: true,
                expandVariables: true,
                load: [configuration_1.configuration],
            }),
        ],
        providers: [],
        exports: [],
    })
], ConfigurationModule);


/***/ }),
/* 109 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.configuration = void 0;
const enum_1 = __webpack_require__(15);
const process = __importStar(__webpack_require__(110));
const configuration = () => {
    const appEnv = process.env.APP_MODE;
    return {
        name: process.env.APP_NAME ?? 'DMS_BE',
        mode: appEnv ?? 'development',
        apps: {
            admin: {
                port: process.env.APP_ADMIN_API_PORT ?? '3000',
                swagger: {
                    username: process.env.APP_ADMIN_SWAGGER_USERNAME,
                    password: process.env.APP_ADMIN_SWAGGER_PASSWORD,
                    servers: {
                        [enum_1.EnvironmentEnum.Development]: {
                            url: process.env.APP_ADMIN_SWAGGER_DEVELOPMENT_URL,
                            description: enum_1.EnvironmentEnum.Development,
                        },
                    },
                },
            },
            dealer: {
                port: process.env.APP_DEALER_API_PORT ?? '3001',
                swagger: {
                    username: process.env.APP_DEALER_SWAGGER_USERNAME,
                    password: process.env.APP_DEALER_SWAGGER_PASSWORD,
                    servers: {
                        [enum_1.EnvironmentEnum.Development]: {
                            url: process.env.APP_DEALER_SWAGGER_DEVELOPMENT_URL,
                            description: enum_1.EnvironmentEnum.Development,
                        },
                    },
                },
            },
            manufacturer: {
                port: process.env.APP_MANUFACTURER_API_PORT ?? '3002',
                swagger: {
                    username: process.env.APP_MANUFACTURER_SWAGGER_USERNAME,
                    password: process.env.APP_MANUFACTURER_SWAGGER_PASSWORD,
                    servers: {
                        [enum_1.EnvironmentEnum.Development]: {
                            url: process.env
                                .APP_MANUFACTURER_SWAGGER_DEVELOPMENT_URL,
                            description: enum_1.EnvironmentEnum.Development,
                        },
                    },
                },
            },
        },
        tokens: {
            jwt: {
                secret: process.env.TOKEN_JWT_SECRET ?? '',
                expiresIn: process.env.TOKEN_JWT_EXPIRE ?? '1h',
            },
        },
        smtp: {
            host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
            port: parseInt(process.env.SMTP_PORT ?? '465'),
            secure: process.env.SMTP_SECURE === 'true',
            user: process.env.SMTP_USER ?? '',
            password: process.env.SMTP_PASSWORD ?? '',
            fromName: process.env.SMTP_FROM_NAME ?? 'DMS',
            fromEmail: process.env.SMTP_FROM_EMAIL ?? '',
        },
        passwordReset: {
            expiryMinutes: parseInt(process.env.PASSWORD_RESET_EXPIRY_MINUTES ?? '15'),
            manufacturerFrontendUrl: process.env.PASSWORD_RESET_MANUFACTURER_FRONTEND_URL ?? '',
            dealerFrontendUrl: process.env.PASSWORD_RESET_DEALER_FRONTEND_URL ?? '',
        },
        database: {
            type: process.env.DATABASE_TYPE ?? 'mysql',
            host: process.env.DATABASE_HOST ?? '127.0.0.1',
            port: parseInt(process.env.DATABASE_PORT ?? '3306'),
            username: process.env.DATABASE_USERNAME ?? 'root',
            password: process.env.DATABASE_PASSWORD ?? 'root',
            database: process.env.DATABASE_NAME ?? 'dms_db',
            synchronize: process.env.DATABASE_SYNCHRONIZE === 'true',
            logging: process.env.DATABASE_LOGGING === 'true',
        },
        whatsapp: {
            phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID ?? '',
            accessToken: process.env.WHATSAPP_ACCESS_TOKEN ?? '',
            apiVersion: process.env.WHATSAPP_API_VERSION ?? 'v22.0',
        },
        apiKeys: {
            syncApiKey: process.env.SYNC_API_KEY ?? '',
        },
        aws: {
            s3: {
                bucketName: process.env.AWS_S3_BUCKET_NAME ?? '',
                region: process.env.AWS_S3_REGION ?? '',
                accessKeyId: process.env.AWS_S3_ACCESS_KEY_ID ?? '',
                secretAccessKey: process.env.AWS_S3_SECRET_ACCESS_KEY ?? '',
                keyPrefix: process.env.AWS_S3_KEY_PREFIX ?? '',
                downloadUrlTtlSeconds: parseInt(process.env.AWS_S3_DOWNLOAD_URL_TTL_SECONDS ?? '900'),
            },
        },
    };
};
exports.configuration = configuration;


/***/ }),
/* 110 */
/***/ ((module) => {

module.exports = require("process");

/***/ }),
/* 111 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerAuthModule = void 0;
const common_1 = __webpack_require__(3);
const dealer_auth_controller_1 = __webpack_require__(112);
const dealer_auth_service_1 = __webpack_require__(113);
const jwt_service_1 = __webpack_require__(114);
const repository_1 = __webpack_require__(70);
const email_1 = __webpack_require__(116);
let DealerAuthModule = class DealerAuthModule {
};
exports.DealerAuthModule = DealerAuthModule;
exports.DealerAuthModule = DealerAuthModule = __decorate([
    (0, common_1.Module)({
        imports: [email_1.EmailModule],
        controllers: [dealer_auth_controller_1.DealerAuthController],
        providers: [repository_1.DealerRepository, dealer_auth_service_1.DealerAuthService, jwt_service_1.JwtService],
    })
], DealerAuthModule);


/***/ }),
/* 112 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerAuthController = void 0;
const common_1 = __webpack_require__(3);
const dealer_auth_service_1 = __webpack_require__(113);
const req_1 = __webpack_require__(125);
const res_1 = __webpack_require__(138);
const swagger_1 = __webpack_require__(127);
const response_interceptor_1 = __webpack_require__(143);
const dto_1 = __webpack_require__(145);
let DealerAuthController = class DealerAuthController {
    constructor(dealerAuthService) {
        this.dealerAuthService = dealerAuthService;
    }
    async login(body) {
        return this.dealerAuthService.login(body);
    }
    async sendOtp(body) {
        return this.dealerAuthService.sendOtp(body);
    }
    async verifyOtp(body) {
        return this.dealerAuthService.verifyOtp(body);
    }
    async sendEmailOtp(body) {
        return this.dealerAuthService.sendEmailOtp(body);
    }
    async verifyEmailOtp(body) {
        return this.dealerAuthService.verifyEmailOtp(body);
    }
    async forgotPassword(body) {
        return this.dealerAuthService.forgotPassword(body);
    }
    async resetPassword(body) {
        return this.dealerAuthService.resetPassword(body);
    }
    async setPassword(body) {
        return this.dealerAuthService.setPassword(body);
    }
    async resendSetupToken(body) {
        return this.dealerAuthService.resendSetupToken(body);
    }
};
exports.DealerAuthController = DealerAuthController;
__decorate([
    (0, common_1.Post)('login'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Dealer login',
        description: 'Authenticate dealer using email and password',
    }),
    (0, swagger_1.ApiBody)({ type: req_1.DealerLoginReqDto }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Login successful',
        type: res_1.DealerLoginResDto,
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        description: 'Invalid email or password',
    }),
    (0, response_interceptor_1.Response)(res_1.DealerLoginResDto, 'Dealer Login successfully'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof req_1.DealerLoginReqDto !== "undefined" && req_1.DealerLoginReqDto) === "function" ? _b : Object]),
    __metadata("design:returntype", typeof (_c = typeof Promise !== "undefined" && Promise) === "function" ? _c : Object)
], DealerAuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('send-otp'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Dealer send OTP',
        description: 'Send OTP to registered dealer mobile number',
    }),
    (0, swagger_1.ApiBody)({ type: req_1.DealerSendOtpReqDto }),
    (0, swagger_1.ApiOkResponse)({
        description: 'OTP sent successfully',
        type: dto_1.EmptyResDto,
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        description: 'Invalid phone number',
    }),
    (0, response_interceptor_1.Response)(dto_1.EmptyResDto, 'Dealer OTP sent successfully'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof req_1.DealerSendOtpReqDto !== "undefined" && req_1.DealerSendOtpReqDto) === "function" ? _d : Object]),
    __metadata("design:returntype", Promise)
], DealerAuthController.prototype, "sendOtp", null);
__decorate([
    (0, common_1.Post)('verify-otp'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Dealer verify OTP',
        description: 'Verify OTP sent to registered dealer mobile number',
    }),
    (0, swagger_1.ApiBody)({ type: req_1.DealerVerifyOtpReqDto }),
    (0, swagger_1.ApiOkResponse)({
        description: 'OTP verified successfully',
        type: res_1.DealerVerifyOtpResDto,
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        description: 'Invalid OTP or phone number',
    }),
    (0, response_interceptor_1.Response)(res_1.DealerVerifyOtpResDto, 'Dealer OTP verified successfully'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof req_1.DealerVerifyOtpReqDto !== "undefined" && req_1.DealerVerifyOtpReqDto) === "function" ? _e : Object]),
    __metadata("design:returntype", typeof (_f = typeof Promise !== "undefined" && Promise) === "function" ? _f : Object)
], DealerAuthController.prototype, "verifyOtp", null);
__decorate([
    (0, common_1.Post)('send-email-otp'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Send email verification OTP to dealer',
        description: 'Send OTP to registered dealer email for verification',
    }),
    (0, swagger_1.ApiBody)({ type: req_1.DealerSendEmailOtpReqDto }),
    (0, swagger_1.ApiOkResponse)({
        description: 'OTP sent successfully',
        type: dto_1.EmptyResDto,
    }),
    (0, swagger_1.ApiBadRequestResponse)({
        description: 'Email not registered',
    }),
    (0, response_interceptor_1.Response)(dto_1.EmptyResDto, 'Email verification OTP sent successfully'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_g = typeof req_1.DealerSendEmailOtpReqDto !== "undefined" && req_1.DealerSendEmailOtpReqDto) === "function" ? _g : Object]),
    __metadata("design:returntype", typeof (_h = typeof Promise !== "undefined" && Promise) === "function" ? _h : Object)
], DealerAuthController.prototype, "sendEmailOtp", null);
__decorate([
    (0, common_1.Post)('verify-email-otp'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Email OTP verification of Dealer',
        description: 'Verify OTP sent to email. Returns access token if password already set, or setup token for first-time password change.',
    }),
    (0, swagger_1.ApiBody)({ type: req_1.DealerVerifyEmailOtpReqDto }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Email verified successfully',
        type: res_1.DealerVerifyEmailOtpResDto,
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        description: 'Invalid or expired OTP',
    }),
    (0, response_interceptor_1.Response)(res_1.DealerVerifyEmailOtpResDto, 'Email verified successfully'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_j = typeof req_1.DealerVerifyEmailOtpReqDto !== "undefined" && req_1.DealerVerifyEmailOtpReqDto) === "function" ? _j : Object]),
    __metadata("design:returntype", typeof (_k = typeof Promise !== "undefined" && Promise) === "function" ? _k : Object)
], DealerAuthController.prototype, "verifyEmailOtp", null);
__decorate([
    (0, common_1.Post)('forgot-password'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Forgot password',
        description: 'Send a password reset link to the registered dealer email',
    }),
    (0, swagger_1.ApiBody)({ type: req_1.DealerForgotPasswordReqDto }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Password reset link sent successfully',
        type: dto_1.EmptyResDto,
    }),
    (0, swagger_1.ApiBadRequestResponse)({
        description: 'Email not registered',
    }),
    (0, response_interceptor_1.Response)(dto_1.EmptyResDto, 'Password reset link sent to your email'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_l = typeof req_1.DealerForgotPasswordReqDto !== "undefined" && req_1.DealerForgotPasswordReqDto) === "function" ? _l : Object]),
    __metadata("design:returntype", typeof (_m = typeof Promise !== "undefined" && Promise) === "function" ? _m : Object)
], DealerAuthController.prototype, "forgotPassword", null);
__decorate([
    (0, common_1.Post)('reset-password'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Reset password',
        description: 'Reset password using the token received via email',
    }),
    (0, swagger_1.ApiBody)({ type: req_1.DealerResetPasswordReqDto }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Password reset successfully',
        type: dto_1.EmptyResDto,
    }),
    (0, swagger_1.ApiBadRequestResponse)({
        description: 'Invalid or expired token, or passwords do not match',
    }),
    (0, response_interceptor_1.Response)(dto_1.EmptyResDto, 'Password reset successfully'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_o = typeof req_1.DealerResetPasswordReqDto !== "undefined" && req_1.DealerResetPasswordReqDto) === "function" ? _o : Object]),
    __metadata("design:returntype", typeof (_p = typeof Promise !== "undefined" && Promise) === "function" ? _p : Object)
], DealerAuthController.prototype, "resetPassword", null);
__decorate([
    (0, common_1.Post)('set-password'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Set password (first-time setup)',
        description: 'Set a new password during first-time setup using the setup token from email verification',
    }),
    (0, swagger_1.ApiBody)({ type: req_1.DealerSetPasswordReqDto }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Password set successfully',
        type: dto_1.EmptyResDto,
    }),
    (0, swagger_1.ApiBadRequestResponse)({
        description: 'Invalid or expired setup token, or passwords do not match',
    }),
    (0, response_interceptor_1.Response)(dto_1.EmptyResDto, 'Password set successfully'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_q = typeof req_1.DealerSetPasswordReqDto !== "undefined" && req_1.DealerSetPasswordReqDto) === "function" ? _q : Object]),
    __metadata("design:returntype", typeof (_r = typeof Promise !== "undefined" && Promise) === "function" ? _r : Object)
], DealerAuthController.prototype, "setPassword", null);
__decorate([
    (0, common_1.Post)('resend-setup-token'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Resend setup token',
        description: 'Get a new setup token when the previous one expired. Only works if email is already verified and password has not been set yet.',
    }),
    (0, swagger_1.ApiBody)({ type: req_1.DealerResendSetupTokenReqDto }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Setup token generated successfully',
        type: res_1.DealerResendSetupTokenResDto,
    }),
    (0, swagger_1.ApiBadRequestResponse)({
        description: 'Email not verified, password already set, or email not found',
    }),
    (0, response_interceptor_1.Response)(res_1.DealerResendSetupTokenResDto, 'Setup token generated successfully'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_s = typeof req_1.DealerResendSetupTokenReqDto !== "undefined" && req_1.DealerResendSetupTokenReqDto) === "function" ? _s : Object]),
    __metadata("design:returntype", typeof (_t = typeof Promise !== "undefined" && Promise) === "function" ? _t : Object)
], DealerAuthController.prototype, "resendSetupToken", null);
exports.DealerAuthController = DealerAuthController = __decorate([
    (0, swagger_1.ApiTags)('Dealer Auth'),
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [typeof (_a = typeof dealer_auth_service_1.DealerAuthService !== "undefined" && dealer_auth_service_1.DealerAuthService) === "function" ? _a : Object])
], DealerAuthController);


/***/ }),
/* 113 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerAuthService = void 0;
const common_1 = __webpack_require__(3);
const config_1 = __webpack_require__(9);
const jwt_service_1 = __webpack_require__(114);
const repository_1 = __webpack_require__(70);
const email_1 = __webpack_require__(116);
const dealer_email_template_utility_1 = __webpack_require__(120);
const enum_1 = __webpack_require__(15);
const axios_1 = __importDefault(__webpack_require__(123));
const crypto_1 = __webpack_require__(124);
const logger_1 = __webpack_require__(6);
let DealerAuthService = class DealerAuthService {
    constructor(dealerRepository, jwtService, emailService, configService) {
        this.dealerRepository = dealerRepository;
        this.jwtService = jwtService;
        this.emailService = emailService;
        this.configService = configService;
    }
    async login(body) {
        const { email, password } = body;
        const dealer = await this.dealerRepository.findOne({
            where: { email },
        });
        if (!dealer) {
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        if (dealer.password !== password) {
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        if (!dealer.isActive) {
            throw new common_1.UnauthorizedException('Your Account is currently Inactive. Kindly contact the admin for support');
        }
        if (!dealer.isEmailVerified || !dealer.isPasswordChanged) {
            return {
                requiresSetup: true,
                isEmailVerified: dealer.isEmailVerified,
                isPasswordChanged: dealer.isPasswordChanged,
                dealer: {
                    email: dealer.email,
                },
            };
        }
        const payload = {
            id: dealer.dealerCode,
            name: dealer.dealerName,
            email: dealer.email,
            role: enum_1.RoleEnum.Dealer,
        };
        const accessToken = this.jwtService.sign(payload);
        return {
            accessToken,
            role: payload.role,
            requiresSetup: false,
            isEmailVerified: dealer.isEmailVerified,
            isPasswordChanged: dealer.isPasswordChanged,
            dealer: {
                dealerCode: dealer.dealerCode,
                dealerName: dealer.dealerName,
                email: dealer.email,
                mobileNumber: dealer.mobileNumber,
                isActive: dealer.isActive,
            },
        };
    }
    async sendOtp(body) {
        const { mobileNumber } = body;
        const dealer = await this.dealerRepository.findOne({
            where: { mobileNumber },
        });
        if (!dealer) {
            throw new common_1.UnauthorizedException('No Dealer found with the provided phone number');
        }
        if (!dealer.isActive) {
            throw new common_1.UnauthorizedException('Your Account is currently Inactive. Kindly contact the admin for support');
        }
        const otp = (0, crypto_1.randomInt)(100000, 999999).toString();
        const otpExpiryAt = new Date(Date.now() + 10 * 60 * 1000);
        const url = `http://msg.jmdinfotek.in/api/mt/SendSMS?user=SSIFAS&password=123456&senderid=SSIFAS&channel=Trans&DCS=0&flashsms=0&number=${mobileNumber}&text=OTP+for+SAISUN+iFAS+ERP+App+is:+${otp}&route=07`;
        try {
            await axios_1.default.get(url);
            dealer.otpCode = otp;
            dealer.otpExpiryAt = otpExpiryAt;
            await this.dealerRepository.save(dealer);
            return;
        }
        catch (error) {
            logger_1.Logger.error(error?.message, error, 'sendOtp');
            throw error;
        }
    }
    async verifyOtp(body) {
        try {
            const { mobileNumber, otp } = body;
            const dealer = await this.dealerRepository.findOne({
                where: { mobileNumber },
            });
            if (!dealer) {
                throw new common_1.UnauthorizedException('No Dealer found with the provided phone number');
            }
            if (!dealer.isActive) {
                throw new common_1.UnauthorizedException('Your Account is currently Inactive. Kindly contact the admin for support');
            }
            if (!dealer.otpCode) {
                throw new common_1.UnauthorizedException('OTP not found. Please request a new OTP.');
            }
            if (!dealer.otpExpiryAt || new Date() > dealer.otpExpiryAt) {
                dealer.otpCode = null;
                dealer.otpExpiryAt = null;
                await this.dealerRepository.save(dealer);
                throw new common_1.UnauthorizedException('OTP has expired. Please request a new OTP.');
            }
            if (dealer.otpCode !== otp) {
                throw new common_1.UnauthorizedException('Invalid OTP. Please try again.');
            }
            dealer.otpCode = null;
            dealer.otpExpiryAt = null;
            await this.dealerRepository.save(dealer);
            if (!dealer.isEmailVerified || !dealer.isPasswordChanged) {
                return {
                    requiresSetup: true,
                    isEmailVerified: dealer.isEmailVerified,
                    isPasswordChanged: dealer.isPasswordChanged,
                    dealer: {
                        email: dealer.email,
                    },
                };
            }
            const payload = {
                id: dealer.dealerCode,
                name: dealer.dealerName,
                email: dealer.email,
                role: enum_1.RoleEnum.Dealer,
            };
            const accessToken = this.jwtService.sign(payload);
            return {
                accessToken,
                role: payload.role,
                requiresSetup: false,
                isEmailVerified: dealer.isEmailVerified,
                isPasswordChanged: dealer.isPasswordChanged,
                dealer: {
                    dealerCode: dealer.dealerCode,
                    dealerName: dealer.dealerName,
                    email: dealer.email,
                    isActive: dealer.isActive,
                },
            };
        }
        catch (error) {
            logger_1.Logger.error(error?.message, error, 'verifyOtp');
            throw error;
        }
    }
    async sendEmailOtp(body) {
        const { email } = body;
        const dealer = await this.dealerRepository.findOne({
            where: { email },
        });
        if (!dealer) {
            throw new common_1.BadRequestException('No Dealer found with the provided email address');
        }
        if (!dealer.isActive) {
            throw new common_1.UnauthorizedException('Your Account is currently Inactive. Kindly contact the admin for support');
        }
        const otp = (0, crypto_1.randomInt)(100000, 999999).toString();
        const otpExpiryAt = new Date(Date.now() + 10 * 60 * 1000);
        try {
            const html = await (0, dealer_email_template_utility_1.renderTemplate)('email-verification-otp', {
                name: dealer.dealerName,
                otp,
                expiryMinutes: 10,
            });
            await this.emailService.sendMail({
                to: dealer.email,
                subject: 'Email Verification OTP',
                html,
            });
            dealer.emailOtpCode = otp;
            dealer.emailOtpExpiryAt = otpExpiryAt;
            await this.dealerRepository.save(dealer);
            return;
        }
        catch (error) {
            logger_1.Logger.error(error?.message, error, 'sendEmailOtp');
            throw error;
        }
    }
    async verifyEmailOtp(body) {
        try {
            const { email, otp } = body;
            const dealer = await this.dealerRepository.findOne({
                where: { email },
            });
            if (!dealer) {
                throw new common_1.BadRequestException('No Dealer found with the provided email address');
            }
            if (!dealer.isActive) {
                throw new common_1.UnauthorizedException('Your Account is currently Inactive. Kindly contact the admin for support');
            }
            if (!dealer.emailOtpCode) {
                throw new common_1.UnauthorizedException('OTP not found. Please request a new OTP.');
            }
            if (!dealer.emailOtpExpiryAt || new Date() > dealer.emailOtpExpiryAt) {
                dealer.emailOtpCode = null;
                dealer.emailOtpExpiryAt = null;
                await this.dealerRepository.save(dealer);
                throw new common_1.UnauthorizedException('OTP has expired. Please request a new OTP.');
            }
            if (dealer.emailOtpCode !== otp) {
                throw new common_1.UnauthorizedException('Invalid OTP. Please try again.');
            }
            dealer.emailOtpCode = null;
            dealer.emailOtpExpiryAt = null;
            dealer.isEmailVerified = true;
            await this.dealerRepository.save(dealer);
            if (dealer.isPasswordChanged) {
                const payload = {
                    id: dealer.dealerCode,
                    name: dealer.dealerName,
                    email: dealer.email,
                    role: enum_1.RoleEnum.Dealer,
                };
                const accessToken = this.jwtService.sign(payload);
                return {
                    accessToken,
                    role: payload.role,
                    requiresSetup: false,
                    isEmailVerified: dealer.isEmailVerified,
                    isPasswordChanged: dealer.isPasswordChanged,
                    dealer: {
                        dealerCode: dealer.dealerCode,
                        dealerName: dealer.dealerName,
                        email: dealer.email,
                        mobileNumber: dealer.mobileNumber,
                        isActive: dealer.isActive,
                    },
                };
            }
            const setupToken = this.jwtService.signSetupToken({
                email: dealer.email,
                id: dealer.dealerCode,
            });
            return {
                setupToken,
                requiresSetup: true,
                isEmailVerified: dealer.isEmailVerified,
                isPasswordChanged: dealer.isPasswordChanged,
                dealer: {
                    email: dealer.email,
                },
            };
        }
        catch (error) {
            logger_1.Logger.error(error?.message, error, 'verifyEmailOtp');
            throw error;
        }
    }
    async forgotPassword(body) {
        const { email } = body;
        const dealer = await this.dealerRepository.findOne({
            where: { email },
        });
        if (!dealer) {
            throw new common_1.BadRequestException('No dealer found with the provided email address');
        }
        if (!dealer.isActive) {
            throw new common_1.UnauthorizedException('Your Account is currently Inactive. Kindly contact the admin for support');
        }
        const resetToken = this.jwtService.signResetToken({
            email: dealer.email,
            id: dealer.dealerCode,
        });
        const frontendUrl = this.configService.get('passwordReset.dealerFrontendUrl');
        const expiryMinutes = this.configService.get('passwordReset.expiryMinutes') ?? 15;
        const resetLink = `${frontendUrl}/reset-password?token=${resetToken}`;
        const html = await (0, dealer_email_template_utility_1.renderTemplate)('forgot-password', {
            dealerName: dealer.dealerName,
            resetLink,
            expiryMinutes,
        });
        await this.emailService.sendMail({
            to: dealer.email,
            subject: 'Reset Your Password',
            html,
        });
    }
    async resetPassword(body) {
        const { token, newPassword, confirmPassword } = body;
        if (newPassword !== confirmPassword) {
            throw new common_1.BadRequestException('New password and confirm password do not match');
        }
        let decoded;
        try {
            decoded = this.jwtService.verifyResetToken(token);
        }
        catch {
            throw new common_1.BadRequestException('Password reset link is invalid or has expired');
        }
        const dealer = await this.dealerRepository.findOne({
            where: {
                email: decoded.email,
                dealerCode: decoded.id,
            },
        });
        if (!dealer) {
            throw new common_1.BadRequestException('Password reset link is invalid or has expired');
        }
        dealer.password = newPassword;
        await this.dealerRepository.save(dealer);
    }
    async setPassword(body) {
        const { setupToken, newPassword, confirmPassword } = body;
        if (newPassword !== confirmPassword) {
            throw new common_1.BadRequestException('New password and confirm password do not match');
        }
        let decoded;
        try {
            decoded = this.jwtService.verifySetupToken(setupToken);
        }
        catch {
            throw new common_1.BadRequestException('Setup token is invalid or has expired. Please restart the verification process.');
        }
        const dealer = await this.dealerRepository.findOne({
            where: {
                email: decoded.email,
                dealerCode: decoded.id,
            },
        });
        if (!dealer) {
            throw new common_1.BadRequestException('Setup token is invalid or has expired. Please restart the verification process.');
        }
        dealer.password = newPassword;
        dealer.isPasswordChanged = true;
        await this.dealerRepository.save(dealer);
    }
    async resendSetupToken(body) {
        const { email } = body;
        const dealer = await this.dealerRepository.findOne({
            where: { email },
        });
        if (!dealer) {
            throw new common_1.BadRequestException('No dealer found with the provided email address');
        }
        if (!dealer.isActive) {
            throw new common_1.UnauthorizedException('Your Account is currently Inactive. Kindly contact the admin for support');
        }
        if (!dealer.isEmailVerified) {
            throw new common_1.BadRequestException('Email is not verified. Please complete email verification first.');
        }
        if (dealer.isPasswordChanged) {
            throw new common_1.BadRequestException('Password has already been set. Please try login.');
        }
        const setupToken = this.jwtService.signSetupToken({
            email: dealer.email,
            id: dealer.dealerCode,
        });
        return { setupToken };
    }
};
exports.DealerAuthService = DealerAuthService;
exports.DealerAuthService = DealerAuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof repository_1.DealerRepository !== "undefined" && repository_1.DealerRepository) === "function" ? _a : Object, typeof (_b = typeof jwt_service_1.JwtService !== "undefined" && jwt_service_1.JwtService) === "function" ? _b : Object, typeof (_c = typeof email_1.EmailService !== "undefined" && email_1.EmailService) === "function" ? _c : Object, typeof (_d = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _d : Object])
], DealerAuthService);


/***/ }),
/* 114 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.JwtService = void 0;
const common_1 = __webpack_require__(3);
const config_1 = __webpack_require__(9);
const jwt = __importStar(__webpack_require__(115));
let JwtService = class JwtService {
    constructor(configService) {
        this.configService = configService;
        this.secret = this.configService.get('tokens.jwt.secret');
        this.expiresIn = this.configService.get('tokens.jwt.expiresIn');
        this.passwordResetExpiryMinutes = this.configService.get('passwordReset.expiryMinutes') ?? 15;
    }
    sign(payload) {
        return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
    }
    signResetToken(payload) {
        return jwt.sign({ ...payload, purpose: 'password-reset' }, this.secret, { expiresIn: `${this.passwordResetExpiryMinutes}m` });
    }
    verifyResetToken(token) {
        const decoded = jwt.verify(token, this.secret);
        if (decoded.purpose !== 'password-reset') {
            throw new Error('Invalid token purpose');
        }
        return decoded;
    }
    signSetupToken(payload) {
        return jwt.sign({ ...payload, purpose: 'first-time-setup' }, this.secret, { expiresIn: '10m' });
    }
    verifySetupToken(token) {
        const decoded = jwt.verify(token, this.secret);
        if (decoded.purpose !== 'first-time-setup') {
            throw new Error('Invalid token purpose');
        }
        return decoded;
    }
};
exports.JwtService = JwtService;
exports.JwtService = JwtService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], JwtService);


/***/ }),
/* 115 */
/***/ ((module) => {

module.exports = require("jsonwebtoken");

/***/ }),
/* 116 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(117), exports);
__exportStar(__webpack_require__(119), exports);


/***/ }),
/* 117 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.EmailService = void 0;
const common_1 = __webpack_require__(3);
const config_1 = __webpack_require__(9);
const nodemailer = __importStar(__webpack_require__(118));
const logger_1 = __webpack_require__(6);
let EmailService = class EmailService {
    constructor(configService) {
        this.configService = configService;
        const port = this.configService.get('smtp.port') ?? 465;
        const secure = this.configService.get('smtp.secure') ?? true;
        this.transporter = nodemailer.createTransport({
            host: this.configService.get('smtp.host'),
            port,
            secure,
            auth: {
                user: this.configService.get('smtp.user'),
                pass: this.configService.get('smtp.password'),
            },
        });
    }
    async sendMail(options) {
        const fromName = this.configService.get('smtp.fromName');
        const fromEmail = this.configService.get('smtp.fromEmail');
        try {
            await this.transporter.sendMail({
                from: `"${fromName}" <${fromEmail}>`,
                to: options.to,
                subject: options.subject,
                html: options.html,
            });
            logger_1.Logger.log(`Email sent to ${options.to} from ${fromEmail} with subject ${options.subject}`, 'EmailService.sendMail');
        }
        catch (error) {
            logger_1.Logger.error(error?.message, error, 'EmailService.sendMail');
            throw error;
        }
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], EmailService);


/***/ }),
/* 118 */
/***/ ((module) => {

module.exports = require("nodemailer");

/***/ }),
/* 119 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.EmailModule = void 0;
const common_1 = __webpack_require__(3);
const email_service_1 = __webpack_require__(117);
let EmailModule = class EmailModule {
};
exports.EmailModule = EmailModule;
exports.EmailModule = EmailModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [email_service_1.EmailService],
        exports: [email_service_1.EmailService],
    })
], EmailModule);


/***/ }),
/* 120 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.renderTemplate = void 0;
const ejs = __importStar(__webpack_require__(121));
const path = __importStar(__webpack_require__(122));
const TEMPLATES_DIR = path.join(__dirname, 'mail', 'templates');
const renderTemplate = (templateName, data) => {
    const filePath = path.join(TEMPLATES_DIR, `${templateName}.ejs`);
    return ejs.renderFile(filePath, data);
};
exports.renderTemplate = renderTemplate;


/***/ }),
/* 121 */
/***/ ((module) => {

module.exports = require("ejs");

/***/ }),
/* 122 */
/***/ ((module) => {

module.exports = require("path");

/***/ }),
/* 123 */
/***/ ((module) => {

module.exports = require("axios");

/***/ }),
/* 124 */
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),
/* 125 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(126), exports);
__exportStar(__webpack_require__(130), exports);
__exportStar(__webpack_require__(131), exports);
__exportStar(__webpack_require__(132), exports);
__exportStar(__webpack_require__(133), exports);
__exportStar(__webpack_require__(134), exports);
__exportStar(__webpack_require__(135), exports);
__exportStar(__webpack_require__(136), exports);
__exportStar(__webpack_require__(137), exports);


/***/ }),
/* 126 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerLoginReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class DealerLoginReqDto {
}
exports.DealerLoginReqDto = DealerLoginReqDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'dealer@test.com',
        description: 'Registered dealer email address',
    }),
    (0, class_transformer_1.Transform)(({ value }) => (value ? value?.toLowerCase() : value)),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DealerLoginReqDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '123456',
        description: 'Password',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DealerLoginReqDto.prototype, "password", void 0);


/***/ }),
/* 127 */
/***/ ((module) => {

module.exports = require("@nestjs/swagger");

/***/ }),
/* 128 */
/***/ ((module) => {

module.exports = require("class-transformer");

/***/ }),
/* 129 */
/***/ ((module) => {

module.exports = require("class-validator");

/***/ }),
/* 130 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerSendOtpReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
class DealerSendOtpReqDto {
}
exports.DealerSendOtpReqDto = DealerSendOtpReqDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '9876543210',
        description: 'Registered dealer phone number',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.Matches)(/^[0-9]{10}$/, { message: 'Mobile number must be 10 digits.' }),
    __metadata("design:type", String)
], DealerSendOtpReqDto.prototype, "mobileNumber", void 0);


/***/ }),
/* 131 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerVerifyOtpReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
class DealerVerifyOtpReqDto {
}
exports.DealerVerifyOtpReqDto = DealerVerifyOtpReqDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '9876543210',
        description: 'Registered dealer phone number',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.Matches)(/^[0-9]{10}$/, { message: 'Mobile number must be 10 digits.' }),
    __metadata("design:type", String)
], DealerVerifyOtpReqDto.prototype, "mobileNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '123456',
        description: 'Generated OTP',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.Length)(6, 6, { message: 'OTP must be 6 digits.' }),
    __metadata("design:type", String)
], DealerVerifyOtpReqDto.prototype, "otp", void 0);


/***/ }),
/* 132 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerForgotPasswordReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class DealerForgotPasswordReqDto {
}
exports.DealerForgotPasswordReqDto = DealerForgotPasswordReqDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'dealer@test.com',
        description: 'Registered dealer email address',
    }),
    (0, class_transformer_1.Transform)(({ value }) => (value ? value?.toLowerCase() : value)),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DealerForgotPasswordReqDto.prototype, "email", void 0);


/***/ }),
/* 133 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerResetPasswordReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
class DealerResetPasswordReqDto {
}
exports.DealerResetPasswordReqDto = DealerResetPasswordReqDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'eyJhbGciOiJIUzI1NiIs...',
        description: 'Password reset token received via email',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DealerResetPasswordReqDto.prototype, "token", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'NewPassword@123',
        description: 'New password',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(6),
    __metadata("design:type", String)
], DealerResetPasswordReqDto.prototype, "newPassword", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'NewPassword@123',
        description: 'Confirm new password (must match newPassword)',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(6),
    __metadata("design:type", String)
], DealerResetPasswordReqDto.prototype, "confirmPassword", void 0);


/***/ }),
/* 134 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerSendEmailOtpReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
const class_transformer_1 = __webpack_require__(128);
class DealerSendEmailOtpReqDto {
}
exports.DealerSendEmailOtpReqDto = DealerSendEmailOtpReqDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'dealer@test.com',
        description: 'Registered dealer email address',
    }),
    (0, class_transformer_1.Transform)(({ value }) => (value ? value?.toLowerCase() : value)),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DealerSendEmailOtpReqDto.prototype, "email", void 0);


/***/ }),
/* 135 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerVerifyEmailOtpReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
const class_transformer_1 = __webpack_require__(128);
class DealerVerifyEmailOtpReqDto {
}
exports.DealerVerifyEmailOtpReqDto = DealerVerifyEmailOtpReqDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'dealer@test.com',
        description: 'Registered dealer email address',
    }),
    (0, class_transformer_1.Transform)(({ value }) => (value ? value?.toLowerCase() : value)),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DealerVerifyEmailOtpReqDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '123456',
        description: 'OTP sent to email',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.Length)(6, 6, { message: 'OTP must be 6 digits.' }),
    __metadata("design:type", String)
], DealerVerifyEmailOtpReqDto.prototype, "otp", void 0);


/***/ }),
/* 136 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerSetPasswordReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
class DealerSetPasswordReqDto {
}
exports.DealerSetPasswordReqDto = DealerSetPasswordReqDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'eyJhbGciOiJIUzI1NiIs...',
        description: 'Setup token received after email verification',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DealerSetPasswordReqDto.prototype, "setupToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'NewPassword@123',
        description: 'New password',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(6),
    __metadata("design:type", String)
], DealerSetPasswordReqDto.prototype, "newPassword", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'NewPassword@123',
        description: 'Confirm new password (must match newPassword)',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(6),
    __metadata("design:type", String)
], DealerSetPasswordReqDto.prototype, "confirmPassword", void 0);


/***/ }),
/* 137 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerResendSetupTokenReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class DealerResendSetupTokenReqDto {
}
exports.DealerResendSetupTokenReqDto = DealerResendSetupTokenReqDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'dealer@test.com',
        description: 'Registered dealer email address',
    }),
    (0, class_transformer_1.Transform)(({ value }) => (value ? value?.toLowerCase() : value)),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DealerResendSetupTokenReqDto.prototype, "email", void 0);


/***/ }),
/* 138 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(139), exports);
__exportStar(__webpack_require__(140), exports);
__exportStar(__webpack_require__(141), exports);
__exportStar(__webpack_require__(142), exports);


/***/ }),
/* 139 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerLoginResDto = exports.DealerDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const enum_1 = __webpack_require__(15);
class DealerDto {
}
exports.DealerDto = DealerDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'DLR001' }),
    __metadata("design:type", String)
], DealerDto.prototype, "dealerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'ABC Motors' }),
    __metadata("design:type", String)
], DealerDto.prototype, "dealerName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'dealer@test.com' }),
    __metadata("design:type", String)
], DealerDto.prototype, "email", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: true }),
    __metadata("design:type", Boolean)
], DealerDto.prototype, "isActive", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '9876543210' }),
    __metadata("design:type", String)
], DealerDto.prototype, "mobileNumber", void 0);
class DealerLoginResDto {
}
exports.DealerLoginResDto = DealerLoginResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    }),
    __metadata("design:type", String)
], DealerLoginResDto.prototype, "accessToken", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: enum_1.RoleEnum.Dealer }),
    __metadata("design:type", typeof (_a = typeof enum_1.RoleEnum !== "undefined" && enum_1.RoleEnum) === "function" ? _a : Object)
], DealerLoginResDto.prototype, "role", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ type: DealerDto }),
    __metadata("design:type", DealerDto)
], DealerLoginResDto.prototype, "dealer", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: true }),
    __metadata("design:type", Boolean)
], DealerLoginResDto.prototype, "requiresSetup", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: false }),
    __metadata("design:type", Boolean)
], DealerLoginResDto.prototype, "isEmailVerified", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: false }),
    __metadata("design:type", Boolean)
], DealerLoginResDto.prototype, "isPasswordChanged", void 0);


/***/ }),
/* 140 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerVerifyOtpResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class DealerVerifyOtpDealerDto {
}
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'D00001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DealerVerifyOtpDealerDto.prototype, "dealerCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Dealer Name' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DealerVerifyOtpDealerDto.prototype, "dealerName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'dealer@example.com' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DealerVerifyOtpDealerDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Boolean)
], DealerVerifyOtpDealerDto.prototype, "isActive", void 0);
class DealerVerifyOtpResDto {
}
exports.DealerVerifyOtpResDto = DealerVerifyOtpResDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        description: 'JWT access token',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DealerVerifyOtpResDto.prototype, "accessToken", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'Dealer',
        description: 'Role of the authenticated user',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DealerVerifyOtpResDto.prototype, "role", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: DealerVerifyOtpDealerDto }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => DealerVerifyOtpDealerDto),
    __metadata("design:type", DealerVerifyOtpDealerDto)
], DealerVerifyOtpResDto.prototype, "dealer", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: true }),
    __metadata("design:type", Boolean)
], DealerVerifyOtpResDto.prototype, "requiresSetup", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: false }),
    __metadata("design:type", Boolean)
], DealerVerifyOtpResDto.prototype, "isEmailVerified", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: false }),
    __metadata("design:type", Boolean)
], DealerVerifyOtpResDto.prototype, "isPasswordChanged", void 0);


/***/ }),
/* 141 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerResendSetupTokenResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class DealerResendSetupTokenResDto {
}
exports.DealerResendSetupTokenResDto = DealerResendSetupTokenResDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'eyJhbGciOiJIUzI1NiIs...',
        description: 'New setup token for first-time password change',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DealerResendSetupTokenResDto.prototype, "setupToken", void 0);


/***/ }),
/* 142 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DealerVerifyEmailOtpResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const enum_1 = __webpack_require__(15);
class DealerVerifyEmailOtpDealerDto {
}
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'D00001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DealerVerifyEmailOtpDealerDto.prototype, "dealerCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Dealer Name' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DealerVerifyEmailOtpDealerDto.prototype, "dealerName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'dealer@test.com' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DealerVerifyEmailOtpDealerDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '9876543210' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DealerVerifyEmailOtpDealerDto.prototype, "mobileNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Boolean)
], DealerVerifyEmailOtpDealerDto.prototype, "isActive", void 0);
class DealerVerifyEmailOtpResDto {
}
exports.DealerVerifyEmailOtpResDto = DealerVerifyEmailOtpResDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        description: 'JWT access token (present only when password was already changed)',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DealerVerifyEmailOtpResDto.prototype, "accessToken", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'eyJhbGciOiJIUzI1NiIs...',
        description: 'Setup token for first-time password change (present only for first-time setup)',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DealerVerifyEmailOtpResDto.prototype, "setupToken", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: true }),
    __metadata("design:type", Boolean)
], DealerVerifyEmailOtpResDto.prototype, "requiresSetup", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: false }),
    __metadata("design:type", Boolean)
], DealerVerifyEmailOtpResDto.prototype, "isEmailVerified", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: false }),
    __metadata("design:type", Boolean)
], DealerVerifyEmailOtpResDto.prototype, "isPasswordChanged", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: enum_1.RoleEnum.Dealer }),
    __metadata("design:type", typeof (_a = typeof enum_1.RoleEnum !== "undefined" && enum_1.RoleEnum) === "function" ? _a : Object)
], DealerVerifyEmailOtpResDto.prototype, "role", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ type: DealerVerifyEmailOtpDealerDto }),
    (0, class_transformer_1.Type)(() => DealerVerifyEmailOtpDealerDto),
    __metadata("design:type", DealerVerifyEmailOtpDealerDto)
], DealerVerifyEmailOtpResDto.prototype, "dealer", void 0);


/***/ }),
/* 143 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Response = Response;
const common_1 = __webpack_require__(3);
const rxjs_1 = __webpack_require__(144);
const class_transformer_1 = __webpack_require__(128);
function Response(responseDto = undefined, message = '') {
    return (0, common_1.UseInterceptors)(new ResponseInterceptor(responseDto, message));
}
class ResponseInterceptor {
    constructor(responseDto, message) {
        this.responseDto = responseDto;
        this.message = message;
    }
    intercept(context, next) {
        return next.handle().pipe((0, rxjs_1.map)((data) => {
            return {
                isError: false,
                message: this.message,
                data: this.responseDto
                    ? (0, class_transformer_1.plainToInstance)(this.responseDto, data, {
                        excludeExtraneousValues: true,
                    })
                    : {},
            };
        }));
    }
}


/***/ }),
/* 144 */
/***/ ((module) => {

module.exports = require("rxjs");

/***/ }),
/* 145 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(146), exports);
__exportStar(__webpack_require__(147), exports);
__exportStar(__webpack_require__(148), exports);


/***/ }),
/* 146 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.EmptyResDto = void 0;
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
class EmptyResDto {
}
exports.EmptyResDto = EmptyResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: false,
    }),
    __metadata("design:type", Boolean)
], EmptyResDto.prototype, "isError", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: '',
        default: '',
    }),
    __metadata("design:type", String)
], EmptyResDto.prototype, "message", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: {},
    }),
    __metadata("design:type", Object)
], EmptyResDto.prototype, "data", void 0);


/***/ }),
/* 147 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ResponseDto = void 0;
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
class ResponseDto {
}
exports.ResponseDto = ResponseDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: false,
    }),
    __metadata("design:type", Boolean)
], ResponseDto.prototype, "isError", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 'Success',
    }),
    __metadata("design:type", String)
], ResponseDto.prototype, "message", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: {},
    }),
    __metadata("design:type", Object)
], ResponseDto.prototype, "data", void 0);


/***/ }),
/* 148 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaginationResDto = exports.MetaDto = void 0;
const swagger_1 = __webpack_require__(127);
const response_dto_1 = __webpack_require__(147);
const class_transformer_1 = __webpack_require__(128);
class MetaDto {
}
exports.MetaDto = MetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'number', example: 100 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], MetaDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'number', example: 1 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], MetaDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'number', example: 10 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], MetaDto.prototype, "limit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'number', example: 10 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], MetaDto.prototype, "totalPages", void 0);
class PaginationResDto extends response_dto_1.ResponseDto {
}
exports.PaginationResDto = PaginationResDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: MetaDto,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", MetaDto)
], PaginationResDto.prototype, "meta", void 0);


/***/ }),
/* 149 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ManufacturerModule = void 0;
const common_1 = __webpack_require__(3);
const manufacturer_controller_1 = __webpack_require__(150);
const manufacturer_service_1 = __webpack_require__(151);
let ManufacturerModule = class ManufacturerModule {
};
exports.ManufacturerModule = ManufacturerModule;
exports.ManufacturerModule = ManufacturerModule = __decorate([
    (0, common_1.Module)({
        controllers: [manufacturer_controller_1.ManufacturerController],
        providers: [manufacturer_service_1.ManufacturerService],
    })
], ManufacturerModule);


/***/ }),
/* 150 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ManufacturerController = void 0;
const common_1 = __webpack_require__(3);
const swagger_1 = __webpack_require__(127);
const manufacturer_service_1 = __webpack_require__(151);
const res_1 = __webpack_require__(152);
const response_interceptor_1 = __webpack_require__(143);
const auth_1 = __webpack_require__(154);
const interface_1 = __webpack_require__(30);
const req_1 = __webpack_require__(157);
const dto_1 = __webpack_require__(145);
let ManufacturerController = class ManufacturerController {
    constructor(manufacturerService) {
        this.manufacturerService = manufacturerService;
    }
    async findAll(req) {
        return this.manufacturerService.findAll(req.user?.id?.toString());
    }
    async createRequest(req, dto) {
        return this.manufacturerService.createRequest(req.user?.id?.toString(), dto);
    }
};
exports.ManufacturerController = ManufacturerController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'List all manufacturers',
        description: 'Get a list of all active manufacturers with dealer-requested status and dealer permission',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'List of manufacturers fetched successfully',
        type: [res_1.ManufacturerResDto],
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of manufacturers',
    }),
    (0, response_interceptor_1.Response)(res_1.ManufacturerResDto, 'List of manufacturers fetched successfully'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _b : Object]),
    __metadata("design:returntype", typeof (_c = typeof Promise !== "undefined" && Promise) === "function" ? _c : Object)
], ManufacturerController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)('request-authorization'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a dealer authorization request',
        description: 'Create a new request for authorization from a manufacturer',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Authorization request created successfully',
    }),
    (0, response_interceptor_1.Response)(dto_1.EmptyResDto, 'Authorization request created successfully'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _d : Object, typeof (_e = typeof req_1.CreateDealerRequestDto !== "undefined" && req_1.CreateDealerRequestDto) === "function" ? _e : Object]),
    __metadata("design:returntype", Promise)
], ManufacturerController.prototype, "createRequest", null);
exports.ManufacturerController = ManufacturerController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiTags)('Manufacturer'),
    (0, common_1.Controller)('manufacturer'),
    __metadata("design:paramtypes", [typeof (_a = typeof manufacturer_service_1.ManufacturerService !== "undefined" && manufacturer_service_1.ManufacturerService) === "function" ? _a : Object])
], ManufacturerController);


/***/ }),
/* 151 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ManufacturerService = void 0;
const common_1 = __webpack_require__(3);
const repository_1 = __webpack_require__(70);
const entities_1 = __webpack_require__(11);
const logger_1 = __webpack_require__(6);
const enum_1 = __webpack_require__(15);
let ManufacturerService = class ManufacturerService {
    constructor(manufacturerRepository, dealerRequestRepository, subscriptionRepository) {
        this.manufacturerRepository = manufacturerRepository;
        this.dealerRequestRepository = dealerRequestRepository;
        this.subscriptionRepository = subscriptionRepository;
    }
    async findAll(dealerCode) {
        try {
            const emptyPermissions = () => ({
                orderEntryAccess: false,
                orderReportAccess: false,
                outstandingReportAccess: false,
                ledgerReportAccess: false,
                complaintManagementAccess: false,
                chatbotAccess: false,
            });
            const now = new Date();
            const [manufacturers, dealerRequests, activeSubscriptions] = await Promise.all([
                this.manufacturerRepository
                    .createQueryBuilder('m')
                    .select([
                    'm.manufacturerCode',
                    'm.manufacturerName',
                    'm.gstNumber',
                    'm.address',
                ])
                    .where('m.isActive = :isActive', { isActive: true })
                    .getMany(),
                this.dealerRequestRepository
                    .createQueryBuilder('dr')
                    .select(['dr.manufacturerCode', 'dr.status', 'dr.permissions'])
                    .where('dr.dealerCode = :dealerCode', { dealerCode })
                    .getMany(),
                this.subscriptionRepository
                    .createQueryBuilder('subscription')
                    .select([
                    'subscription.manufacturerCode',
                    'subscription.subscriptionPermissions',
                ])
                    .innerJoin(entities_1.SubscriptionDealerEntity, 'subsDealer', 'subsDealer.subscriptionCode = subscription.subscriptionCode ' +
                    'AND subsDealer.manufacturerCode = subscription.manufacturerCode ' +
                    'AND subsDealer.dealerCode = :dealerCode ' +
                    'AND subsDealer.isActiveInSubscription = true', { dealerCode })
                    .where('subscription.isActive = :isActive', { isActive: true })
                    .andWhere('subscription.endDate >= :now', { now })
                    .andWhere('FIND_IN_SET(:dealerCode, subscription.dealerCodes)', {
                    dealerCode,
                })
                    .getMany(),
            ]);
            const requestByManufacturer = new Map(dealerRequests.map((r) => [r.manufacturerCode, r]));
            const subscriptionUnionByManufacturer = new Map();
            for (const sub of activeSubscriptions) {
                const perms = sub.subscriptionPermissions;
                if (!perms)
                    continue;
                let acc = subscriptionUnionByManufacturer.get(sub.manufacturerCode);
                if (!acc) {
                    acc = emptyPermissions();
                    subscriptionUnionByManufacturer.set(sub.manufacturerCode, acc);
                }
                acc.orderEntryAccess = acc.orderEntryAccess || !!perms.orderEntryAccess;
                acc.orderReportAccess =
                    acc.orderReportAccess || !!perms.orderReportAccess;
                acc.outstandingReportAccess =
                    acc.outstandingReportAccess || !!perms.outstandingReportAccess;
                acc.ledgerReportAccess =
                    acc.ledgerReportAccess || !!perms.ledgerReportAccess;
                acc.complaintManagementAccess =
                    acc.complaintManagementAccess || !!perms.complaintManagementAccess;
                acc.chatbotAccess = acc.chatbotAccess || !!perms.chatbotAccess;
            }
            return manufacturers.map((manufacturer) => {
                const dealerRequest = requestByManufacturer.get(manufacturer.manufacturerCode);
                const granted = dealerRequest?.permissions;
                let finalPermissions;
                if (!granted) {
                    finalPermissions = emptyPermissions();
                }
                else {
                    const subsUnion = subscriptionUnionByManufacturer.get(manufacturer.manufacturerCode) ?? emptyPermissions();
                    finalPermissions = {
                        orderEntryAccess: !!granted.orderEntryAccess && subsUnion.orderEntryAccess,
                        orderReportAccess: !!granted.orderReportAccess && subsUnion.orderReportAccess,
                        outstandingReportAccess: !!granted.outstandingReportAccess &&
                            subsUnion.outstandingReportAccess,
                        ledgerReportAccess: !!granted.ledgerReportAccess && subsUnion.ledgerReportAccess,
                        complaintManagementAccess: !!granted.complaintManagementAccess &&
                            subsUnion.complaintManagementAccess,
                        chatbotAccess: !!granted.chatbotAccess && subsUnion.chatbotAccess,
                    };
                }
                return {
                    manufacturerCode: manufacturer.manufacturerCode,
                    manufacturerName: manufacturer.manufacturerName,
                    gstNumber: manufacturer.gstNumber,
                    address: manufacturer.address,
                    requestedStatus: dealerRequest?.status ?? null,
                    permissions: finalPermissions,
                };
            });
        }
        catch (error) {
            logger_1.Logger.error(`findAll failed for dealer '${dealerCode}': ${error.message}`, error.stack);
            throw error;
        }
    }
    async createRequest(dealerCode, dto) {
        if (!dealerCode) {
            throw new common_1.UnauthorizedException('User identifier not found in token.');
        }
        const { manufacturerCode, requestRemark } = dto;
        const manufacturer = await this.manufacturerRepository.findOne({
            where: { manufacturerCode, isActive: true },
        });
        if (!manufacturer) {
            throw new common_1.NotFoundException('Manufacturer not found');
        }
        const existingRequest = await this.dealerRequestRepository.findOne({
            where: {
                dealerCode,
                manufacturerCode,
            },
        });
        if (existingRequest) {
            if (existingRequest.status === enum_1.DealerStatusEnum.BLACKLISTED) {
                throw new common_1.BadRequestException('Dealer was not requested to manufacturer because that dealer is blacklisted for that manufacturer.');
            }
            if (existingRequest.status === enum_1.DealerStatusEnum.APPROVED) {
                throw new common_1.ConflictException('Already approved');
            }
            if (existingRequest.status === enum_1.DealerStatusEnum.PENDING) {
                throw new common_1.ConflictException('A pending request already exists');
            }
            if (existingRequest.status === enum_1.DealerStatusEnum.REJECTED) {
                existingRequest.status = enum_1.DealerStatusEnum.PENDING;
                existingRequest.requestRemark = requestRemark || null;
                existingRequest.requestDate = new Date();
                await this.dealerRequestRepository.save(existingRequest);
                return;
            }
        }
        const newRequest = this.dealerRequestRepository.create({
            dealerCode,
            manufacturerCode,
            requestRemark: requestRemark || undefined,
            status: enum_1.DealerStatusEnum.PENDING,
            requestDate: new Date(),
        });
        await this.dealerRequestRepository.save(newRequest);
    }
};
exports.ManufacturerService = ManufacturerService;
exports.ManufacturerService = ManufacturerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof repository_1.ManufacturerRepository !== "undefined" && repository_1.ManufacturerRepository) === "function" ? _a : Object, typeof (_b = typeof repository_1.DealerRequestRepository !== "undefined" && repository_1.DealerRequestRepository) === "function" ? _b : Object, typeof (_c = typeof repository_1.SubscriptionRepository !== "undefined" && repository_1.SubscriptionRepository) === "function" ? _c : Object])
], ManufacturerService);


/***/ }),
/* 152 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(153), exports);


/***/ }),
/* 153 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ManufacturerResDto = void 0;
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
const interface_1 = __webpack_require__(30);
class ManufacturerResDto {
}
exports.ManufacturerResDto = ManufacturerResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'DE0001' }),
    __metadata("design:type", String)
], ManufacturerResDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'ABC Manufacturers' }),
    __metadata("design:type", String)
], ManufacturerResDto.prototype, "manufacturerName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '6541236987598741236' }),
    __metadata("design:type", Object)
], ManufacturerResDto.prototype, "gstNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '123 Main Street' }),
    __metadata("design:type", String)
], ManufacturerResDto.prototype, "address", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'open' }),
    __metadata("design:type", Object)
], ManufacturerResDto.prototype, "requestedStatus", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: {
            orderEntryAccess: false,
            orderReportAccess: false,
            outstandingReportAccess: false,
            ledgerReportAccess: false,
            complaintManagementAccess: false,
            chatbotAccess: false,
        },
    }),
    __metadata("design:type", typeof (_a = typeof interface_1.SubscriptionPermissions !== "undefined" && interface_1.SubscriptionPermissions) === "function" ? _a : Object)
], ManufacturerResDto.prototype, "permissions", void 0);


/***/ }),
/* 154 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(155), exports);
__exportStar(__webpack_require__(114), exports);
__exportStar(__webpack_require__(156), exports);


/***/ }),
/* 155 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.JwtGuard = void 0;
const common_1 = __webpack_require__(3);
const config_1 = __webpack_require__(9);
const jwt = __importStar(__webpack_require__(115));
let JwtGuard = class JwtGuard {
    constructor(configService) {
        this.configService = configService;
    }
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
            throw new common_1.UnauthorizedException('No token provided');
        }
        const token = authHeader.split(' ')[1];
        try {
            const secret = this.configService.get('tokens.jwt.secret');
            const decoded = jwt.verify(token, secret);
            request.user = decoded;
            return true;
        }
        catch (error) {
            if (error instanceof jwt.TokenExpiredError) {
                throw new common_1.UnauthorizedException('Token has expired');
            }
            if (error instanceof jwt.JsonWebTokenError) {
                throw new common_1.UnauthorizedException('Invalid token');
            }
            throw new common_1.UnauthorizedException('Authentication failed');
        }
    }
};
exports.JwtGuard = JwtGuard;
exports.JwtGuard = JwtGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], JwtGuard);


/***/ }),
/* 156 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SyncApiKeyGuard = void 0;
const common_1 = __webpack_require__(3);
const config_1 = __webpack_require__(9);
const crypto = __importStar(__webpack_require__(124));
let SyncApiKeyGuard = class SyncApiKeyGuard {
    constructor(configService) {
        this.configService = configService;
    }
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const apiKey = request.headers['x-api-key'];
        if (!apiKey) {
            throw new common_1.UnauthorizedException('API key is required');
        }
        const configuredApiKey = this.configService.get('apiKeys.syncApiKey');
        if (!configuredApiKey) {
            throw new common_1.UnauthorizedException('Sync API key is not configured');
        }
        const keyFromRequest = Buffer.from(apiKey);
        const configuredKey = Buffer.from(configuredApiKey);
        if (keyFromRequest.length !== configuredKey.length ||
            !crypto.timingSafeEqual(keyFromRequest, configuredKey)) {
            throw new common_1.UnauthorizedException('Invalid API key');
        }
        return true;
    }
};
exports.SyncApiKeyGuard = SyncApiKeyGuard;
exports.SyncApiKeyGuard = SyncApiKeyGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], SyncApiKeyGuard);


/***/ }),
/* 157 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(158), exports);


/***/ }),
/* 158 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateDealerRequestDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
class CreateDealerRequestDto {
}
exports.CreateDealerRequestDto = CreateDealerRequestDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'MNF001' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDealerRequestDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'I want to partner with you' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDealerRequestDto.prototype, "requestRemark", void 0);


/***/ }),
/* 159 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BillingPartyModule = void 0;
const common_1 = __webpack_require__(3);
const billing_party_controller_1 = __webpack_require__(160);
const billing_party_service_1 = __webpack_require__(161);
let BillingPartyModule = class BillingPartyModule {
};
exports.BillingPartyModule = BillingPartyModule;
exports.BillingPartyModule = BillingPartyModule = __decorate([
    (0, common_1.Module)({
        controllers: [billing_party_controller_1.BillingPartyController],
        providers: [billing_party_service_1.BillingPartyService],
    })
], BillingPartyModule);


/***/ }),
/* 160 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BillingPartyController = void 0;
const common_1 = __webpack_require__(3);
const swagger_1 = __webpack_require__(127);
const billing_party_service_1 = __webpack_require__(161);
const res_1 = __webpack_require__(163);
const auth_1 = __webpack_require__(154);
const interface_1 = __webpack_require__(30);
const response_interceptor_1 = __webpack_require__(143);
const req_1 = __webpack_require__(169);
const dto_1 = __webpack_require__(145);
const express_1 = __webpack_require__(173);
let BillingPartyController = class BillingPartyController {
    constructor(billingPartyService) {
        this.billingPartyService = billingPartyService;
    }
    async addRequestApproval(req, dto) {
        const dealerCode = String(req.user.id);
        return await this.billingPartyService.addRequestApproval(dealerCode, dto);
    }
    async findPendingManufacturers(req, billingPartyId) {
        const dealerCode = String(req.user.id);
        return await this.billingPartyService.findPendingApprovalManufacturers(dealerCode, billingPartyId);
    }
    async create(req, dto) {
        const dealerCode = String(req.user.id);
        return await this.billingPartyService.createBillingParty(dealerCode, dto);
    }
    async findAll(req) {
        const dealerCode = req.user.id;
        return await this.billingPartyService.findAllUnderDealer(String(dealerCode));
    }
    async findOne(billingPartyId) {
        return await this.billingPartyService.findById(billingPartyId);
    }
    async update(req, billingPartyId, dto) {
        const dealerCode = String(req.user.id);
        return await this.billingPartyService.updateBillingParty(billingPartyId, dealerCode, dto);
    }
    async remove(req, billingPartyId) {
        const dealerCode = String(req.user.id);
        return await this.billingPartyService.removeBillingParty(billingPartyId, dealerCode);
    }
    async exportBillingParties(req, res) {
        res.set({
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Expose-Headers': 'content-disposition',
            'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept, Authorization',
        });
        const dealerCode = String(req.user.id);
        await this.billingPartyService.exportToExcel(dealerCode, res);
    }
};
exports.BillingPartyController = BillingPartyController;
__decorate([
    (0, common_1.Post)('request-approval'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Request approval for a billing party' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Approval requested successfully',
        type: res_1.AddRequestApprovalResDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Dealer not found',
    }),
    (0, swagger_1.ApiResponse)({
        status: 422,
        description: 'Validation failed - Invalid request data',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized - Invalid or missing JWT token',
    }),
    (0, response_interceptor_1.Response)(res_1.AddRequestApprovalResDto, 'Approval requested successfully'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _b : Object, typeof (_c = typeof req_1.AddRequestApprovalDto !== "undefined" && req_1.AddRequestApprovalDto) === "function" ? _c : Object]),
    __metadata("design:returntype", typeof (_d = typeof Promise !== "undefined" && Promise) === "function" ? _d : Object)
], BillingPartyController.prototype, "addRequestApproval", null);
__decorate([
    (0, common_1.Get)('pending-manufacturers/:billingPartyId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Fetch pending approval manufacturers for a billing party',
    }),
    (0, swagger_1.ApiParam)({
        name: 'billingPartyId',
        description: 'ID of the billing party',
        type: Number,
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Manufacturers fetched successfully',
        type: [res_1.PendingApprovalManufacturerResDto],
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Dealer not found',
    }),
    (0, swagger_1.ApiResponse)({
        status: 422,
        description: 'Validation failed - Invalid request data',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized - Invalid or missing JWT token',
    }),
    (0, response_interceptor_1.Response)(res_1.PendingApprovalManufacturerResDto, 'Manufacturers fetched successfully'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('billingPartyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _e : Object, Number]),
    __metadata("design:returntype", typeof (_f = typeof Promise !== "undefined" && Promise) === "function" ? _f : Object)
], BillingPartyController.prototype, "findPendingManufacturers", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({
        summary: 'Create Billing Party',
        description: 'Creates a new billing party for a dealer. The billing party code is auto-generated. Validates dealer existence.',
    }),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.CreateBillingPartyResDto,
        description: 'Billing party created successfully',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Dealer not found',
    }),
    (0, swagger_1.ApiResponse)({
        status: 422,
        description: 'Validation failed - Invalid request data',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized - Invalid or missing JWT token',
    }),
    (0, response_interceptor_1.Response)(res_1.CreateBillingPartyResDto, 'Billing party created successfully'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_g = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _g : Object, typeof (_h = typeof req_1.CreateBillingPartyDto !== "undefined" && req_1.CreateBillingPartyDto) === "function" ? _h : Object]),
    __metadata("design:returntype", typeof (_j = typeof Promise !== "undefined" && Promise) === "function" ? _j : Object)
], BillingPartyController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Fetch all billing parties for the current dealer' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Billing parties fetched successfully',
        type: [res_1.GetBillingPartyResDto],
    }),
    (0, response_interceptor_1.Response)(res_1.GetBillingPartyResDto, 'Billing parties fetched successfully'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_k = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _k : Object]),
    __metadata("design:returntype", typeof (_l = typeof Promise !== "undefined" && Promise) === "function" ? _l : Object)
], BillingPartyController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':billingPartyId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Fetch single billing party by ID' }),
    (0, swagger_1.ApiParam)({
        name: 'billingPartyId',
        description: 'ID of the billing party to retrieve',
        type: Number,
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Billing party fetched successfully',
        type: res_1.GetSingleBillingPartyResDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Billing party not found',
    }),
    (0, response_interceptor_1.Response)(res_1.GetSingleBillingPartyResDto, 'Billing party fetched successfully'),
    __param(0, (0, common_1.Param)('billingPartyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", typeof (_m = typeof Promise !== "undefined" && Promise) === "function" ? _m : Object)
], BillingPartyController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':billingPartyId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Update Billing Party details and status' }),
    (0, swagger_1.ApiParam)({
        name: 'billingPartyId',
        description: 'ID of the billing party to update',
        type: Number,
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Billing party updated successfully',
        type: res_1.CreateBillingPartyResDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Dealer not found',
    }),
    (0, swagger_1.ApiResponse)({
        status: 422,
        description: 'Validation failed - Invalid request data',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized - Invalid or missing JWT token',
    }),
    (0, response_interceptor_1.Response)(res_1.CreateBillingPartyResDto, 'Billing party updated successfully'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('billingPartyId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_o = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _o : Object, Number, typeof (_p = typeof req_1.UpdateBillingPartyDto !== "undefined" && req_1.UpdateBillingPartyDto) === "function" ? _p : Object]),
    __metadata("design:returntype", typeof (_q = typeof Promise !== "undefined" && Promise) === "function" ? _q : Object)
], BillingPartyController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':billingPartyId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiParam)({
        name: 'billingPartyId',
        description: 'ID of the billing party to delete',
        type: Number,
    }),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a billing party record' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Billing party deleted successfully',
        type: dto_1.EmptyResDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Billing party not found',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized',
    }),
    (0, response_interceptor_1.Response)(dto_1.EmptyResDto, 'Billing party deleted successfully'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('billingPartyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_r = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _r : Object, Number]),
    __metadata("design:returntype", Promise)
], BillingPartyController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)('excel/export'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Export billing parties to Excel',
        description: 'Exports all billing parties of the current dealer to an Excel file',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Excel file downloaded' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_s = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _s : Object, typeof (_t = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _t : Object]),
    __metadata("design:returntype", Promise)
], BillingPartyController.prototype, "exportBillingParties", null);
exports.BillingPartyController = BillingPartyController = __decorate([
    (0, swagger_1.ApiTags)('Billing Party'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, common_1.Controller)('billing-party'),
    __metadata("design:paramtypes", [typeof (_a = typeof billing_party_service_1.BillingPartyService !== "undefined" && billing_party_service_1.BillingPartyService) === "function" ? _a : Object])
], BillingPartyController);


/***/ }),
/* 161 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BillingPartyService = void 0;
const common_1 = __webpack_require__(3);
const repository_1 = __webpack_require__(70);
const typeorm_1 = __webpack_require__(13);
const enum_1 = __webpack_require__(15);
const exceljs_1 = __webpack_require__(162);
let BillingPartyService = class BillingPartyService {
    constructor(billingPartyRepository, approvalRepository, dealerRepository, manufacturerRepository) {
        this.billingPartyRepository = billingPartyRepository;
        this.approvalRepository = approvalRepository;
        this.dealerRepository = dealerRepository;
        this.manufacturerRepository = manufacturerRepository;
    }
    async checkUniqueness(dto, id) {
        const billingPartyConditions = [];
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
                    throw new common_1.ConflictException('Billing party with this party name already exists');
                if (dto?.gstNumber && dto?.gstNumber?.trim() !== '') {
                    if (dto?.gstNumber !== 'URP' &&
                        existingBillingParty.gstNumber === dto?.gstNumber)
                        throw new common_1.ConflictException('Billing party with this GST number already exists');
                }
            }
        }
    }
    async addRequestApproval(dealerCode, dto) {
        if (!dealerCode) {
            throw new common_1.BadRequestException('Dealer code is required');
        }
        try {
            const dealer = await this.dealerRepository.findOne({
                where: { dealerCode },
            });
            if (!dealer) {
                throw new common_1.BadRequestException('Invalid dealer code');
            }
            const existingApproval = await this.approvalRepository.findOne({
                where: {
                    dealerCode,
                    billingPartyId: dto.billingPartyId,
                    manufacturerCode: dto.manufacturerCode,
                },
            });
            if (existingApproval) {
                if (existingApproval.approvalStatus ===
                    enum_1.BillingPartyApprovalStatus.APPROVED) {
                    throw new common_1.ConflictException('Billing Party is already approved for this manufacturer');
                }
                if (existingApproval.approvalStatus === enum_1.BillingPartyApprovalStatus.PENDING) {
                    return existingApproval;
                }
                if (existingApproval.approvalStatus ===
                    enum_1.BillingPartyApprovalStatus.REJECTED) {
                    existingApproval.approvalStatus = enum_1.BillingPartyApprovalStatus.PENDING;
                    return await this.approvalRepository.save(existingApproval);
                }
            }
            const approvalRequest = this.approvalRepository.create({
                ...dto,
                dealerCode,
                approvalStatus: enum_1.BillingPartyApprovalStatus.PENDING,
                createdBy: dealerCode,
            });
            return await this.approvalRepository.save(approvalRequest);
        }
        catch (error) {
            common_1.Logger.error(`Error adding request approval for billing party ${dto.billingPartyId}: ${error.message}`, error.stack);
            throw error;
        }
    }
    async findPendingApprovalManufacturers(dealerCode, billingPartyId) {
        if (!dealerCode) {
            throw new common_1.BadRequestException('Dealer code is required');
        }
        try {
            const dealer = await this.dealerRepository.findOne({
                where: { dealerCode },
            });
            if (!dealer) {
                throw new common_1.BadRequestException('Invalid dealer code');
            }
            if (!dealer || !dealer.manufacturerCodes?.length) {
                return [];
            }
            const pendingApprovals = await this.approvalRepository.find({
                where: {
                    dealerCode,
                    billingPartyId,
                    approvalStatus: (0, typeorm_1.In)([
                        enum_1.BillingPartyApprovalStatus.PENDING,
                        enum_1.BillingPartyApprovalStatus.APPROVED,
                    ]),
                    manufacturerCode: (0, typeorm_1.In)(dealer.manufacturerCodes),
                },
            });
            const pendingManufacturerCodes = new Set(pendingApprovals.map((app) => app.manufacturerCode));
            const remainingManufacturerCodes = dealer.manufacturerCodes.filter((code) => !pendingManufacturerCodes.has(code));
            const manufacturers = await this.manufacturerRepository.find({
                where: {
                    manufacturerCode: (0, typeorm_1.In)(remainingManufacturerCodes),
                },
            });
            return manufacturers.map((manufacturer) => ({
                manufacturerCode: manufacturer.manufacturerCode,
                manufacturerName: manufacturer.manufacturerName,
                gstNumber: manufacturer.gstNumber,
                address: manufacturer.address,
            }));
        }
        catch (error) {
            common_1.Logger.error(`Error fetching manufacturers for billing party ${billingPartyId}: ${error.message}`, error.stack);
            throw error;
        }
    }
    async createBillingParty(dealerCode, dto) {
        if (!dealerCode) {
            throw new common_1.BadRequestException('Dealer code is required');
        }
        const dlrCode = await this.dealerRepository.findOne({
            where: { dealerCode },
        });
        if (!dlrCode) {
            throw new common_1.BadRequestException('Invalid dealer code');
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
        }
        catch (error) {
            common_1.Logger.error(error.message, error.stack);
            throw error;
        }
    }
    async findAllUnderDealer(dealerCode) {
        if (!dealerCode) {
            throw new common_1.BadRequestException('Dealer code is required');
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
                approvals: bp?.approvals?.map((app) => ({
                    manufacturerName: app?.manufacturer?.manufacturerName || 'N/A',
                    approvalStatus: app?.approvalStatus,
                })) || [],
            }));
        }
        catch (error) {
            common_1.Logger.error(`Error fetching billing parties for dealer ${dealerCode}: ${error.message}`, error.stack);
            throw error;
        }
    }
    async findById(billingPartyId) {
        try {
            const billingParty = await this.billingPartyRepository.findOne({
                where: { id: billingPartyId },
            });
            if (!billingParty) {
                throw new common_1.NotFoundException('Billing party not found');
            }
            return billingParty;
        }
        catch (error) {
            common_1.Logger.error(error.message, error.stack);
            throw error;
        }
    }
    async updateBillingParty(billingPartyId, dealerCode, dto) {
        if (!dealerCode) {
            throw new common_1.BadRequestException('Dealer code is required');
        }
        try {
            const dealer = await this.dealerRepository.findOne({
                where: { dealerCode: dealerCode },
            });
            if (!dealer) {
                throw new common_1.NotFoundException('Dealer not found');
            }
            const billingParty = await this.billingPartyRepository.findOne({
                where: { id: billingPartyId, dealerCode },
            });
            if (!billingParty) {
                throw new common_1.NotFoundException('Billing party not found');
            }
            await this.checkUniqueness(dto, billingPartyId);
            await this.billingPartyRepository.update({ id: billingPartyId, dealerCode }, { ...dto, updatedBy: dealerCode });
            const updated = await this.billingPartyRepository.findOneBy({
                id: billingPartyId,
                dealerCode,
            });
            if (!updated) {
                throw new common_1.NotFoundException('Billing party not found after update');
            }
            return updated;
        }
        catch (error) {
            common_1.Logger.error(error.message, error.stack);
            throw error;
        }
    }
    async removeBillingParty(billingPartyId, dealerCode) {
        if (!dealerCode) {
            throw new common_1.BadRequestException('Dealer code is required');
        }
        try {
            const dealer = await this.dealerRepository.findOne({
                where: { dealerCode },
            });
            if (!dealer) {
                throw new common_1.NotFoundException('Dealer not found');
            }
            const billingParty = await this.billingPartyRepository.findOne({
                where: { id: billingPartyId, dealerCode },
            });
            if (!billingParty) {
                throw new common_1.NotFoundException('Billing party not found');
            }
            await this.approvalRepository.delete({ billingPartyId });
            await this.billingPartyRepository.remove(billingParty);
            return;
        }
        catch (error) {
            common_1.Logger.error(`Error removing billing party ${billingPartyId}: ${error.message}`, error.stack);
            throw error;
        }
    }
    async exportToExcel(dealerCode, res) {
        if (!dealerCode) {
            throw new common_1.BadRequestException('Dealer code is required');
        }
        try {
            const dealer = await this.dealerRepository.findOne({
                where: { dealerCode },
            });
            if (!dealer) {
                throw new common_1.NotFoundException('Dealer not found');
            }
            const billingParties = await this.billingPartyRepository.find({
                where: { dealerCode },
                order: { createdAt: 'DESC' },
            });
            const workbook = new exceljs_1.Workbook();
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
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            const fileName = `Billing_Party_${new Date()
                .toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' })
                .replace(' ', 'T')
                .replace(/:/g, '-')}.xlsx`;
            res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
            await workbook.xlsx.write(res);
            res.end();
        }
        catch (error) {
            common_1.Logger.error(`Error exporting billing parties to excel for dealer ${dealerCode}: ${error.message}`, error.stack);
            throw error;
        }
    }
};
exports.BillingPartyService = BillingPartyService;
exports.BillingPartyService = BillingPartyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof repository_1.BillingPartyRepository !== "undefined" && repository_1.BillingPartyRepository) === "function" ? _a : Object, typeof (_b = typeof repository_1.BillingPartyRequestApprovalRepository !== "undefined" && repository_1.BillingPartyRequestApprovalRepository) === "function" ? _b : Object, typeof (_c = typeof repository_1.DealerRepository !== "undefined" && repository_1.DealerRepository) === "function" ? _c : Object, typeof (_d = typeof repository_1.ManufacturerRepository !== "undefined" && repository_1.ManufacturerRepository) === "function" ? _d : Object])
], BillingPartyService);


/***/ }),
/* 162 */
/***/ ((module) => {

module.exports = require("exceljs");

/***/ }),
/* 163 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(164), exports);
__exportStar(__webpack_require__(165), exports);
__exportStar(__webpack_require__(166), exports);
__exportStar(__webpack_require__(167), exports);
__exportStar(__webpack_require__(168), exports);


/***/ }),
/* 164 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetBillingPartyResDto = exports.BillingPartyApprovalResDto = void 0;
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class BillingPartyApprovalResDto {
}
exports.BillingPartyApprovalResDto = BillingPartyApprovalResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'Manufacturer A' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BillingPartyApprovalResDto.prototype, "manufacturerName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'APPROVED' }),
    __metadata("design:type", typeof (_a = typeof enum_1.BillingPartyApprovalStatus !== "undefined" && enum_1.BillingPartyApprovalStatus) === "function" ? _a : Object)
], BillingPartyApprovalResDto.prototype, "approvalStatus", void 0);
class GetBillingPartyResDto {
}
exports.GetBillingPartyResDto = GetBillingPartyResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'DLR001' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetBillingPartyResDto.prototype, "dealerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '1' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Number)
], GetBillingPartyResDto.prototype, "billingPartyId", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'ABC Party' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetBillingPartyResDto.prototype, "partyName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'GST0496Z01' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], GetBillingPartyResDto.prototype, "gstNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({ example: '9876543210' }),
    (0, class_validator_1.Matches)(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' }),
    __metadata("design:type", String)
], GetBillingPartyResDto.prototype, "mobileNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'abc@example.com' }),
    (0, class_transformer_1.Transform)(({ value }) => (value ? value?.toLowerCase() : value)),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], GetBillingPartyResDto.prototype, "email", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: true }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], GetBillingPartyResDto.prototype, "isActive", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ type: [BillingPartyApprovalResDto] }),
    (0, class_transformer_1.Type)(() => BillingPartyApprovalResDto),
    __metadata("design:type", Array)
], GetBillingPartyResDto.prototype, "approvals", void 0);


/***/ }),
/* 165 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateBillingPartyResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class CreateBillingPartyResDto {
}
exports.CreateBillingPartyResDto = CreateBillingPartyResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '1' }),
    __metadata("design:type", Number)
], CreateBillingPartyResDto.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'John Doe Enterprise' }),
    __metadata("design:type", String)
], CreateBillingPartyResDto.prototype, "partyName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'john@example.com' }),
    __metadata("design:type", String)
], CreateBillingPartyResDto.prototype, "email", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '22AAAAA0000A1Z5' }),
    __metadata("design:type", Object)
], CreateBillingPartyResDto.prototype, "gstNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '9876543210' }),
    __metadata("design:type", String)
], CreateBillingPartyResDto.prototype, "mobileNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '123, Main Street, New Delhi' }),
    __metadata("design:type", String)
], CreateBillingPartyResDto.prototype, "address", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], CreateBillingPartyResDto.prototype, "isActive", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2026-02-10T11:15:01Z' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], CreateBillingPartyResDto.prototype, "createdAt", void 0);


/***/ }),
/* 166 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PendingApprovalManufacturerResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class PendingApprovalManufacturerResDto {
}
exports.PendingApprovalManufacturerResDto = PendingApprovalManufacturerResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'MNF001' }),
    __metadata("design:type", String)
], PendingApprovalManufacturerResDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'Manufacturer A' }),
    __metadata("design:type", String)
], PendingApprovalManufacturerResDto.prototype, "manufacturerName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'GST0496Z01' }),
    __metadata("design:type", Object)
], PendingApprovalManufacturerResDto.prototype, "gstNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '123, Main Street, New Delhi' }),
    __metadata("design:type", String)
], PendingApprovalManufacturerResDto.prototype, "address", void 0);


/***/ }),
/* 167 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AddRequestApprovalResDto = void 0;
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
const class_transformer_1 = __webpack_require__(128);
class AddRequestApprovalResDto {
}
exports.AddRequestApprovalResDto = AddRequestApprovalResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 123 }),
    __metadata("design:type", Number)
], AddRequestApprovalResDto.prototype, "billingPartyId", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'DLR001' }),
    __metadata("design:type", String)
], AddRequestApprovalResDto.prototype, "dealerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'MNF001' }),
    __metadata("design:type", String)
], AddRequestApprovalResDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'PENDING' }),
    __metadata("design:type", typeof (_a = typeof enum_1.BillingPartyApprovalStatus !== "undefined" && enum_1.BillingPartyApprovalStatus) === "function" ? _a : Object)
], AddRequestApprovalResDto.prototype, "approvalStatus", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2026-02-10T13:26:08Z' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], AddRequestApprovalResDto.prototype, "createdAt", void 0);


/***/ }),
/* 168 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetSingleBillingPartyResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class GetSingleBillingPartyResDto {
}
exports.GetSingleBillingPartyResDto = GetSingleBillingPartyResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GetSingleBillingPartyResDto.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'ABC Party' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetSingleBillingPartyResDto.prototype, "partyName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'GST0496Z01' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], GetSingleBillingPartyResDto.prototype, "gstNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '123 Main St, City, State' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetSingleBillingPartyResDto.prototype, "address", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({ example: '9876543210' }),
    (0, class_validator_1.Matches)(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' }),
    __metadata("design:type", String)
], GetSingleBillingPartyResDto.prototype, "mobileNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'abc@example.com' }),
    (0, class_transformer_1.Transform)(({ value }) => (value ? value?.toLowerCase() : value)),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], GetSingleBillingPartyResDto.prototype, "email", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: true }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], GetSingleBillingPartyResDto.prototype, "isActive", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2024-01-01T00:00:00Z' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], GetSingleBillingPartyResDto.prototype, "createdAt", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2024-01-01T00:00:00Z' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], GetSingleBillingPartyResDto.prototype, "updatedAt", void 0);


/***/ }),
/* 169 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(170), exports);
__exportStar(__webpack_require__(171), exports);
__exportStar(__webpack_require__(172), exports);


/***/ }),
/* 170 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateBillingPartyDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class CreateBillingPartyDto {
}
exports.CreateBillingPartyDto = CreateBillingPartyDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'John Doe Enterprise', required: true }),
    (0, class_transformer_1.Transform)(({ value }) => (value ? value.trim() : value)),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 150),
    __metadata("design:type", String)
], CreateBillingPartyDto.prototype, "partyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '22AAAAA0000A1Z5', required: false }),
    (0, class_transformer_1.Transform)(({ value }) => (value ? value.toUpperCase().trim() : value)),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], CreateBillingPartyDto.prototype, "gstNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '9876543210', required: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' }),
    __metadata("design:type", String)
], CreateBillingPartyDto.prototype, "mobileNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '123, Main Street, New Delhi', required: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 250),
    __metadata("design:type", String)
], CreateBillingPartyDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'john@example.com', required: true }),
    (0, class_transformer_1.Transform)(({ value }) => (value ? value?.toLowerCase() : value)),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.Length)(5, 50),
    __metadata("design:type", String)
], CreateBillingPartyDto.prototype, "email", void 0);


/***/ }),
/* 171 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AddRequestApprovalDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
class AddRequestApprovalDto {
}
exports.AddRequestApprovalDto = AddRequestApprovalDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AddRequestApprovalDto.prototype, "billingPartyId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'MNF001' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddRequestApprovalDto.prototype, "manufacturerCode", void 0);


/***/ }),
/* 172 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateBillingPartyDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
const create_billing_party_dto_1 = __webpack_require__(170);
class UpdateBillingPartyDto extends (0, swagger_1.PartialType)(create_billing_party_dto_1.CreateBillingPartyDto) {
}
exports.UpdateBillingPartyDto = UpdateBillingPartyDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: true, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateBillingPartyDto.prototype, "isActive", void 0);


/***/ }),
/* 173 */
/***/ ((module) => {

module.exports = require("express");

/***/ }),
/* 174 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ComplaintModule = void 0;
const common_1 = __webpack_require__(3);
const complaint_service_1 = __webpack_require__(175);
const complaint_controller_1 = __webpack_require__(177);
let ComplaintModule = class ComplaintModule {
};
exports.ComplaintModule = ComplaintModule;
exports.ComplaintModule = ComplaintModule = __decorate([
    (0, common_1.Module)({
        controllers: [complaint_controller_1.ComplaintController],
        providers: [complaint_service_1.ComplaintService],
    })
], ComplaintModule);


/***/ }),
/* 175 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ComplaintService = void 0;
const common_1 = __webpack_require__(3);
const repository_1 = __webpack_require__(70);
const enum_1 = __webpack_require__(15);
const logger_1 = __webpack_require__(6);
const typeorm_1 = __webpack_require__(13);
const whatsapp_service_1 = __webpack_require__(176);
let ComplaintService = class ComplaintService {
    constructor(complaintRepository, manufacturerRepository, dealerRepository, complaintActionLogRepository, whatsappService) {
        this.complaintRepository = complaintRepository;
        this.manufacturerRepository = manufacturerRepository;
        this.dealerRepository = dealerRepository;
        this.complaintActionLogRepository = complaintActionLogRepository;
        this.whatsappService = whatsappService;
    }
    isValidDate(dateString, label) {
        if (!dateString) {
            return undefined;
        }
        const [year, month, day] = dateString.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        date.setHours(0, 0, 0, 0);
        if (date.getFullYear() !== year ||
            date.getMonth() !== month - 1 ||
            date.getDate() !== day) {
            throw new common_1.UnprocessableEntityException(`Invalid ${label} date. Date should be in YYYY-MM-DD format`);
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (date > today) {
            throw new common_1.UnprocessableEntityException(`Invalid ${label} date. Date cannot be a future date`);
        }
        return date;
    }
    toDefinedFields(source, dateFields = []) {
        return Object.entries(source).reduce((acc, [key, value]) => {
            if (value === undefined)
                return acc;
            acc[key] = dateFields.includes(key)
                ? new Date(value)
                : value;
            return acc;
        }, {});
    }
    async generateComplaintNumber(dealerCode) {
        const lastComplaint = await this.complaintRepository
            .createQueryBuilder('complaint')
            .select(['complaint.complaintNumber'])
            .where('complaint.dealerCode = :dealerCode', { dealerCode })
            .orderBy('complaint.createdAt', 'DESC')
            .limit(1)
            .getOne();
        let counter = 1;
        if (lastComplaint) {
            const lastCode = lastComplaint.complaintNumber;
            const parts = lastCode.split('/');
            if (parts.length === 2) {
                const lastCounter = parseInt(parts[1], 10);
                if (!isNaN(lastCounter)) {
                    counter = lastCounter + 1;
                }
            }
        }
        return `${dealerCode}/${counter}`;
    }
    async sendComplaintStatusNotifications(complaintId, complaint) {
        try {
            const now = new Date();
            const formattedDate = [
                String(now.getDate()).padStart(2, '0'),
                String(now.getMonth() + 1).padStart(2, '0'),
                now.getFullYear(),
            ].join('-');
            const data = await this.complaintRepository
                .createQueryBuilder('complaint')
                .where('complaint.id = :id', { id: complaintId })
                .leftJoinAndSelect('complaint.manufacturer', 'manufacturer', 'manufacturer.manufacturerCode = complaint.manufacturerCode')
                .leftJoinAndSelect('complaint.dealer', 'dealer', 'dealer.dealerCode = complaint.dealerCode')
                .getOne();
            const notificationPayload = {
                complaintNumber: complaint.complaintNumber,
                dealerName: data?.dealer?.dealerName || ' ',
                complaintStatus: complaint.status,
                updatedDate: formattedDate,
                manufacturerName: data?.manufacturer?.manufacturerName || ' ',
            };
            const targets = [
                {
                    entity: data?.dealer,
                    logContext: 'DealerCreateComplaint.sendToDealer',
                },
                {
                    entity: data?.manufacturer,
                    logContext: 'DealerCreateComplaint.sendToManufacturer',
                },
            ];
            for (const target of targets) {
                if (target.entity && target.entity?.whatsappNumber?.trim()) {
                    this.whatsappService
                        .sendComplaintStatusUpdatedNotification(target.entity.whatsappNumber, {
                        ...notificationPayload,
                        contactPerson: target.entity.contactPerson || ' ',
                    })
                        .catch((error) => {
                        logger_1.Logger.error(`Error sending complaint message to ${target.entity === data?.dealer ? data?.dealer?.dealerCode : data?.manufacturer?.manufacturerCode}: ${error.message}`, error.response?.data?.error?.message || error.stack, target.logContext);
                    });
                }
            }
        }
        catch (error) {
            logger_1.Logger.error(`Failed to send complaint status notifications: ${error.message}`, error.response?.data?.error?.message || error.stack, 'dealer.complaint.sendComplaintStatusNotifications');
        }
    }
    async createComplaint(req, dto) {
        try {
            const { id: dealerCode, name: dealerName } = req.user;
            const dealerCodeString = dealerCode.toString();
            const manufacturer = await this.manufacturerRepository.findOne({
                where: { manufacturerCode: dto.manufacturerCode },
            });
            if (!manufacturer) {
                throw new common_1.NotFoundException('Manufacturer not found');
            }
            const dealer = await this.dealerRepository.findOne({
                where: { dealerCode: dealerCodeString },
            });
            if (!dealer) {
                throw new common_1.NotFoundException('Dealer not found');
            }
            const complaintNumber = await this.generateComplaintNumber(dealerCodeString);
            const complaintDate = this.isValidDate(dto.complaintDate, 'complaintDate');
            const invoiceDate = this.isValidDate(dto.invoiceDate, 'invoiceDate');
            const complaint = this.complaintRepository.create({
                manufacturerCode: dto.manufacturerCode,
                complaintNumber,
                complaintDate,
                complaintTime: dto.complaintTime,
                complaintType: dto.complaintType,
                complaintDescription: dto.complaintDescription,
                concernPersonName: dto.concernPersonName,
                contactNumber: dto.contactNumber,
                referenceInvoiceNo: dto.referenceInvoiceNo,
                invoiceDate,
                dealerCode: dealerCodeString,
                complaintBy: dto.complaintBy,
                status: enum_1.ComplaintStatusEnum.PENDING,
                createdBy: dealerName,
            });
            const savedComplaint = await this.complaintRepository.save(complaint);
            const dt = complaint.complaintDate;
            const formattedDate = `${String(dt.getDate()).padStart(2, '0')}-${String(dt.getMonth() + 1).padStart(2, '0')}-${dt.getFullYear()}`;
            const notificationPayload = {
                complaintNumber,
                dealerName: dealer.dealerName,
                complaintDate: formattedDate,
                manufacturerName: manufacturer.manufacturerName,
            };
            const targets = [
                { entity: dealer, logContext: 'DealerCreateComplaint' },
                {
                    entity: manufacturer,
                    logContext: 'DealerCreateComplaint.sendToManufacturer',
                },
            ];
            for (const target of targets) {
                if (target.entity && target.entity.whatsappNumber) {
                    this.whatsappService
                        .sendDmsComplaintCreated(target.entity.whatsappNumber, {
                        ...notificationPayload,
                        contactPerson: target.entity.contactPerson,
                    })
                        .catch((error) => {
                        logger_1.Logger.error(`Error sending complaint message to ${target.entity === dealer ? dealer.dealerCode : manufacturer.manufacturerCode}: ${error?.response?.data?.error?.message || error?.message}`, error?.response?.data?.error?.message || error?.stack, target.logContext);
                    });
                }
            }
            return savedComplaint;
        }
        catch (error) {
            logger_1.Logger.error(error);
            throw error;
        }
    }
    async findAllComplaint(req, query) {
        try {
            const { id: dealerCode } = req.user;
            const { manufacturerCode, search, page, limit } = query;
            const pageNum = page ? page : 1;
            const limitNum = limit ? limit : 10;
            const manufacturer = await this.manufacturerRepository.findOne({
                where: { manufacturerCode },
            });
            if (!manufacturer) {
                throw new common_1.NotFoundException('Manufacturer not found');
            }
            const queryBuilder = this.complaintRepository
                .createQueryBuilder('complaint')
                .leftJoin('complaint.dealer', 'dealer', 'complaint.dealerCode = dealer.dealerCode')
                .orderBy('complaint.createdAt', 'DESC');
            queryBuilder.where('complaint.manufacturerCode = :manufacturerCode AND complaint.dealerCode = :dealerCode', {
                manufacturerCode,
                dealerCode: dealerCode,
            });
            if (search) {
                queryBuilder.andWhere('(LOWER(complaint.complaintNumber) LIKE LOWER(:search) OR LOWER(dealer.dealerName) LIKE LOWER(:search))', { search: `%${search}%` });
            }
            queryBuilder.offset((pageNum - 1) * limitNum).limit(Number(limitNum));
            const [data, total] = await queryBuilder.getManyAndCount();
            return {
                isError: false,
                message: 'Complaint list fetched successfully',
                data,
                meta: {
                    total,
                    page: pageNum,
                    limit: limitNum,
                    totalPages: Math.ceil(total / limitNum),
                },
            };
        }
        catch (error) {
            logger_1.Logger.error(error);
            throw error;
        }
    }
    async updateComplaint(id, dto) {
        try {
            const complaint = await this.complaintRepository.findOne({
                where: { id },
            });
            if (!complaint) {
                throw new common_1.NotFoundException('Complaint not found');
            }
            if (complaint.status !== enum_1.ComplaintStatusEnum.PENDING) {
                throw new common_1.ConflictException('Complaint can only be edited when status is PENDING');
            }
            const { complaintDate: complaintDateStr, invoiceDate: invoiceDateStr, ...restDto } = dto;
            const complaintDate = this.isValidDate(complaintDateStr, 'complaintDate');
            const invoiceDate = this.isValidDate(invoiceDateStr, 'invoiceDate');
            const changes = this.toDefinedFields(restDto);
            if (complaintDate !== undefined)
                changes.complaintDate = complaintDate;
            if (invoiceDate !== undefined)
                changes.invoiceDate = invoiceDate;
            if (!Object.keys(changes).length) {
                return complaint;
            }
            await this.complaintRepository.update(id, changes);
            return { ...complaint, ...changes };
        }
        catch (error) {
            logger_1.Logger.error(error);
            throw error;
        }
    }
    async openComplaint(id) {
        try {
            const complaint = await this.complaintRepository.findOne({
                where: { id },
            });
            if (!complaint) {
                throw new common_1.NotFoundException('Complaint not found');
            }
            if (complaint.status !== enum_1.ComplaintStatusEnum.PENDING) {
                throw new common_1.ConflictException('Only PENDING complaints can be opened');
            }
            complaint.status = enum_1.ComplaintStatusEnum.OPEN;
            complaint.updatedAt = new Date();
            await this.sendComplaintStatusNotifications(id, {
                complaintNumber: complaint.complaintNumber,
                status: enum_1.ComplaintStatusEnum.OPEN,
            });
            return await this.complaintRepository.save(complaint);
        }
        catch (error) {
            logger_1.Logger.error(error);
            throw error;
        }
    }
    async closeComplaint(id, dto, dealerName) {
        try {
            const complaint = await this.complaintRepository.findOne({
                where: { id },
            });
            if (!complaint) {
                throw new common_1.NotFoundException('Complaint not found');
            }
            if (complaint.status === enum_1.ComplaintStatusEnum.CLOSE) {
                throw new common_1.ConflictException('Complaint is already closed');
            }
            complaint.status = enum_1.ComplaintStatusEnum.CLOSE;
            complaint.updatedAt = new Date();
            const actionLog = this.complaintActionLogRepository.create({
                complaintId: complaint.id,
                isClosingEntry: true,
                closingRemark: dto.closingRemark,
                closingDate: new Date(),
                closingBy: dealerName,
            });
            await this.complaintActionLogRepository.save(actionLog);
            await this.sendComplaintStatusNotifications(id, {
                complaintNumber: complaint.complaintNumber,
                status: enum_1.ComplaintStatusEnum.CLOSE,
            });
            return await this.complaintRepository.save(complaint);
        }
        catch (error) {
            logger_1.Logger.error(error);
            throw error;
        }
    }
    async reopenComplaint(id) {
        try {
            const complaint = await this.complaintRepository.findOne({
                where: { id },
            });
            if (!complaint) {
                throw new common_1.NotFoundException('Complaint not found');
            }
            if (complaint.status !== enum_1.ComplaintStatusEnum.CLOSE) {
                throw new common_1.ConflictException('Only CLOSED complaints can be reopened');
            }
            await this.complaintActionLogRepository.delete({
                complaintId: complaint.id,
                isClosingEntry: true,
            });
            complaint.status = enum_1.ComplaintStatusEnum.OPEN;
            complaint.updatedAt = new Date();
            await this.sendComplaintStatusNotifications(id, {
                complaintNumber: complaint.complaintNumber,
                status: 'reopen',
            });
            return await this.complaintRepository.save(complaint);
        }
        catch (error) {
            logger_1.Logger.error(error);
            throw error;
        }
    }
    async remove(dto) {
        try {
            const complaints = await this.complaintRepository.find({
                where: {
                    id: (0, typeorm_1.In)(dto.ids),
                },
            });
            if (complaints.length !== dto.ids.length) {
                const foundIds = new Set(complaints.map((c) => c.id));
                const notFoundIds = dto.ids.filter((id) => !foundIds.has(id));
                throw new common_1.NotFoundException('Complaints with the following IDs were not found: ' +
                    notFoundIds.join(', '));
            }
            for (const complaint of complaints) {
                if (complaint.status !== enum_1.ComplaintStatusEnum.PENDING) {
                    throw new common_1.ConflictException(`Complaint ${complaint.complaintNumber} cannot be deleted because it is in ${complaint.status} status. Only PENDING complaints can be deleted.`);
                }
            }
            const actionLogs = await this.complaintActionLogRepository.find({
                where: {
                    complaintId: (0, typeorm_1.In)(dto.ids),
                },
            });
            if (actionLogs.length > 0) {
                throw new common_1.ConflictException('Cannot delete complaints that have action logs');
            }
            await this.complaintRepository.delete(complaints.map((c) => c.id));
        }
        catch (error) {
            logger_1.Logger.error(error);
            throw error;
        }
    }
    async addActionLog(complaintId, dto) {
        try {
            const complaint = await this.complaintRepository.findOne({
                where: { id: complaintId },
            });
            if (!complaint) {
                throw new common_1.NotFoundException('Complaint not found');
            }
            if (complaint.status === enum_1.ComplaintStatusEnum.CLOSE) {
                throw new common_1.ConflictException('Cannot add action log to a closed complaint');
            }
            if (complaint.status === enum_1.ComplaintStatusEnum.PENDING) {
                throw new common_1.ConflictException('Cannot add action log to a pending complaint. Please open the complaint first.');
            }
            const actionLog = this.complaintActionLogRepository.create({
                complaintId,
                followUpDate: dto.followUpDate
                    ? this.isValidDate(dto.followUpDate)
                    : undefined,
                followUpBy: dto.followUpBy,
                contactPerson: dto.contactPerson,
                description: dto.description,
                isVisited: dto.isVisited,
                visitedDate: dto.visitedDate
                    ? this.isValidDate(dto.visitedDate)
                    : undefined,
                visitDescription: dto.visitDescription,
                isClosingEntry: false,
            });
            const savedActionLog = await this.complaintActionLogRepository.save(actionLog);
            const now = new Date();
            const formattedDate = [
                String(now.getDate()).padStart(2, '0'),
                String(now.getMonth() + 1).padStart(2, '0'),
                now.getFullYear(),
            ].join('-');
            if (actionLog) {
                const [dealer, manufacturer] = await Promise.all([
                    this.dealerRepository.findOne({
                        where: { dealerCode: complaint.dealerCode },
                    }),
                    this.manufacturerRepository.findOne({
                        where: { manufacturerCode: complaint.manufacturerCode },
                    }),
                ]);
                const notificationPayload = {
                    complaintNumber: complaint.complaintNumber,
                    dealerName: dealer?.dealerName || ' ',
                    complaintStatus: complaint.status,
                    actionLogDescription: actionLog.description || ' ',
                    actionDate: formattedDate,
                    manufacturerName: manufacturer?.manufacturerName || ' ',
                };
                const targets = [
                    {
                        entity: dealer,
                        logContext: 'DealerCreateComplaint.sendToDealer',
                    },
                    {
                        entity: manufacturer,
                        logContext: 'DealerCreateComplaint.sendToManufacturer',
                    },
                ];
                for (const target of targets) {
                    if (target.entity && target.entity?.whatsappNumber?.trim()) {
                        this.whatsappService
                            .sendComplaintActionUpdatedNotification(target.entity.whatsappNumber, {
                            ...notificationPayload,
                            contactPerson: target.entity?.contactPerson || ' ',
                        })
                            .catch((error) => {
                            logger_1.Logger.error(`Error sending notification to ${target.entity === dealer ? dealer?.dealerName : manufacturer?.manufacturerName}: ${error.message}`, error.response.data.error.message || error.stack, target.logContext);
                        });
                    }
                }
            }
            return savedActionLog;
        }
        catch (error) {
            logger_1.Logger.error(error);
            throw error;
        }
    }
    async getActionLogs(complaintId) {
        try {
            const complaint = await this.complaintRepository.findOne({
                where: { id: complaintId },
            });
            if (!complaint) {
                throw new common_1.NotFoundException('Complaint not found');
            }
            const queryBuilder = this.complaintActionLogRepository
                .createQueryBuilder('actionLog')
                .where('actionLog.complaintId = :complaintId', { complaintId })
                .orderBy('actionLog.createdAt', 'ASC');
            const actionLogs = await queryBuilder.getMany();
            return actionLogs;
        }
        catch (error) {
            logger_1.Logger.error(error);
            throw error;
        }
    }
};
exports.ComplaintService = ComplaintService;
exports.ComplaintService = ComplaintService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof repository_1.ComplaintRepository !== "undefined" && repository_1.ComplaintRepository) === "function" ? _a : Object, typeof (_b = typeof repository_1.ManufacturerRepository !== "undefined" && repository_1.ManufacturerRepository) === "function" ? _b : Object, typeof (_c = typeof repository_1.DealerRepository !== "undefined" && repository_1.DealerRepository) === "function" ? _c : Object, typeof (_d = typeof repository_1.ComplaintActionLogRepository !== "undefined" && repository_1.ComplaintActionLogRepository) === "function" ? _d : Object, typeof (_e = typeof whatsapp_service_1.WhatsAppService !== "undefined" && whatsapp_service_1.WhatsAppService) === "function" ? _e : Object])
], ComplaintService);


/***/ }),
/* 176 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.WhatsAppService = void 0;
const common_1 = __webpack_require__(3);
const config_1 = __webpack_require__(9);
const axios_1 = __importDefault(__webpack_require__(123));
const logger_1 = __webpack_require__(6);
const enum_1 = __webpack_require__(15);
let WhatsAppService = class WhatsAppService {
    constructor(configService) {
        this.configService = configService;
        const phoneNumberId = this.configService.get('whatsapp.phoneNumberId');
        const apiVersion = this.configService.get('whatsapp.apiVersion');
        this.apiUrl = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;
        this.accessToken = this.configService.get('whatsapp.accessToken');
    }
    onModuleInit() {
        const phoneNumberId = this.configService.get('whatsapp.phoneNumberId');
        const accessToken = this.configService.get('whatsapp.accessToken');
        if (!phoneNumberId) {
            logger_1.Logger.warn('WHATSAPP_PHONE_NUMBER_ID is not configured. WhatsApp messages will fail.', 'WhatsAppService');
        }
        if (!accessToken) {
            logger_1.Logger.warn('WHATSAPP_ACCESS_TOKEN is not configured. WhatsApp messages will fail.', 'WhatsAppService');
        }
    }
    validatePhoneNumber(phone) {
        const digits = phone.replace(/[^0-9]/g, '');
        if (/^[6-9]\d{9}$/.test(digits)) {
            return `91${digits}`;
        }
        if (/^91[6-9]\d{9}$/.test(digits)) {
            return digits;
        }
        return null;
    }
    async sendTemplate(options) {
        const validPhone = this.validatePhoneNumber(options.to);
        if (!validPhone) {
            const msg = `Invalid WhatsApp phone number: "${options.to}"`;
            logger_1.Logger.warn(msg, 'WhatsAppService.sendTemplate');
            throw new Error(msg);
        }
        options.to = validPhone;
        const payload = {
            messaging_product: 'whatsapp',
            to: options.to,
            type: 'template',
            template: options.template,
        };
        try {
            const response = await axios_1.default.post(this.apiUrl, payload, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${this.accessToken}`,
                },
            });
            logger_1.Logger.log(`WhatsApp template "${options.template.name}" sent to ${options.to}`, 'WhatsAppService.sendTemplate');
            return response.data;
        }
        catch (error) {
            if (error?.response?.data?.error?.message) {
                logger_1.Logger.error(`WhatsApp template "${options.template.name}" sending failed: ${error?.response?.data?.error?.message}`, 'WhatsAppService.sendTemplate');
            }
            throw error;
        }
    }
    async sendSubscriptionActivated(to, params) {
        const template = this.buildTemplate(enum_1.WhatsAppTemplateName.SUBSCRIPTION_ACTIVATED, [
            params.contactPerson,
            params.manufacturerName,
            params.subscriptionType.toString(),
            params.subscriptionEndDate,
        ]);
        return this.sendTemplate({ to, template });
    }
    async sendPriceListUploadToDealer(to, params) {
        const template = this.buildTemplate(enum_1.WhatsAppTemplateName.DMS_PRICE_LIST_UPLOAD, [params.contactPerson, params.manufacturerName, params.effectiveDate]);
        return this.sendTemplate({ to, template });
    }
    async sendDmsNewDocumentsUploaded(to, params) {
        const template = this.buildTemplate(enum_1.WhatsAppTemplateName.DMS_NEW_DOCUMENTS_UPLOADED, [
            params.contactPerson,
            params.manufacturerName,
            params.documentType,
            params.uploadDate,
        ]);
        return this.sendTemplate({ to, template });
    }
    async sendDmsComplaintCreated(to, params) {
        const template = this.buildTemplate(enum_1.WhatsAppTemplateName.DMS_COMPLAINT_CREATED, [
            params.contactPerson,
            params.complaintNumber,
            params.dealerName,
            params.complaintDate,
            params.manufacturerName,
        ]);
        return this.sendTemplate({ to, template });
    }
    async sendComplaintStatusUpdatedNotification(to, params) {
        const template = this.buildTemplate(enum_1.WhatsAppTemplateName.DMS_COMPLAINT_STATUS_UPDATED, [
            params.contactPerson,
            params.complaintNumber,
            params.dealerName,
            params.complaintStatus,
            params.updatedDate,
            params.manufacturerName,
        ]);
        return this.sendTemplate({ to, template });
    }
    async sendComplaintActionUpdatedNotification(to, params) {
        const template = this.buildTemplate(enum_1.WhatsAppTemplateName.DMS_COMPLAINT_ACTION_UPDATED, [
            params.contactPerson,
            params.complaintNumber,
            params.dealerName,
            params.complaintStatus,
            params.actionLogDescription,
            params.actionDate,
            params.manufacturerName,
        ]);
        return this.sendTemplate({ to, template });
    }
    buildTemplate(templateName, bodyTexts, languageCode = 'en') {
        const parameters = bodyTexts.map((text) => ({
            type: enum_1.WhatsAppParameterType.TEXT,
            text,
        }));
        const components = [
            {
                type: enum_1.WhatsAppComponentType.BODY,
                parameters,
            },
        ];
        return {
            name: templateName,
            language: { code: languageCode },
            components,
        };
    }
    async sendDealerRequestApproved(to, params) {
        const template = this.buildTemplate(enum_1.WhatsAppTemplateName.DMS_ACCOUNT_APPROVED, [
            params.contactPersonDealerName,
            params.email,
            params.manufacturerName,
            params.approvalDate,
        ]);
        return this.sendTemplate({ to, template });
    }
    async sendDealerRequestRejected(to, params) {
        const template = this.buildTemplate(enum_1.WhatsAppTemplateName.DMS_ACCOUNT_REJECTED, [
            params.contactPersonDealerName,
            params.email,
            params.manufacturerName,
            params.rejectionDate,
        ]);
        return this.sendTemplate({ to, template });
    }
    async sendSubscriptionAllottedToDealerAndManufacturer(to, params) {
        const template = this.buildTemplate(enum_1.WhatsAppTemplateName.DMS_SUBSCRIPTION_ALLOTTED, [
            params.contactPerson,
            params.email,
            params.manufacturerOrDealerName,
            params.subscriptionType.toString(),
            params.allotmentDate,
        ]);
        return this.sendTemplate({ to, template });
    }
    async sendDeliveryOrderCreated(to, params) {
        const template = this.buildTemplate(enum_1.WhatsAppTemplateName.DMS_DELIVERY_ORDER_CREATED, [
            params.contactPerson,
            params.dealerName,
            params.orderNumber,
            params.deliveryOrderNumber,
            params.deliveryOrderDate,
            params.deliveryOrderQuantity,
            params.manufacturerName,
        ]);
        return this.sendTemplate({ to, template });
    }
};
exports.WhatsAppService = WhatsAppService;
exports.WhatsAppService = WhatsAppService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], WhatsAppService);


/***/ }),
/* 177 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ComplaintController = void 0;
const common_1 = __webpack_require__(3);
const complaint_service_1 = __webpack_require__(175);
const req_1 = __webpack_require__(178);
const response_interceptor_1 = __webpack_require__(143);
const res_1 = __webpack_require__(185);
const auth_1 = __webpack_require__(154);
const swagger_1 = __webpack_require__(127);
const interface_1 = __webpack_require__(30);
const dto_1 = __webpack_require__(145);
let ComplaintController = class ComplaintController {
    constructor(complaintService) {
        this.complaintService = complaintService;
    }
    async create(dto, req) {
        return this.complaintService.createComplaint(req, dto);
    }
    async findAllComplaint(req, query) {
        return this.complaintService.findAllComplaint(req, query);
    }
    async updateComplaint(id, dto) {
        return this.complaintService.updateComplaint(id, dto);
    }
    async openComplaint(id) {
        return this.complaintService.openComplaint(id);
    }
    async closeComplaint(id, dto, req) {
        const { name: dealerName } = req.user;
        return this.complaintService.closeComplaint(id, dto, dealerName);
    }
    async reopenComplaint(id) {
        return this.complaintService.reopenComplaint(id);
    }
    async remove(dto) {
        return this.complaintService.remove(dto);
    }
    async addActionLog(id, dto) {
        return this.complaintService.addActionLog(id, dto);
    }
    async getActionLogs(id) {
        return this.complaintService.getActionLogs(id);
    }
};
exports.ComplaintController = ComplaintController;
__decorate([
    (0, common_1.Post)('add'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Add new complaint' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Complaint created successfully',
        type: res_1.CreateComplaintResDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Dealer not found' }),
    (0, response_interceptor_1.Response)(res_1.CreateComplaintResDto, 'Complaint created successfully'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof req_1.CreateComplaintDto !== "undefined" && req_1.CreateComplaintDto) === "function" ? _b : Object, typeof (_c = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _c : Object]),
    __metadata("design:returntype", typeof (_d = typeof Promise !== "undefined" && Promise) === "function" ? _d : Object)
], ComplaintController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'List complaints with search, filter, and pagination',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of complaints fetched successfully',
        type: res_1.ListComplaintResDto,
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _e : Object, typeof (_f = typeof req_1.ComplaintQueryDto !== "undefined" && req_1.ComplaintQueryDto) === "function" ? _f : Object]),
    __metadata("design:returntype", typeof (_g = typeof Promise !== "undefined" && Promise) === "function" ? _g : Object)
], ComplaintController.prototype, "findAllComplaint", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Update complaint (only when status is PENDING)' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Complaint ID ', type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Complaint updated successfully',
        type: res_1.UpdatedListDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 409,
        description: 'Complaint can only be edited when status is PENDING',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Complaint not found' }),
    (0, response_interceptor_1.Response)(res_1.UpdatedListDto, 'Complaint updated successfully'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, typeof (_h = typeof req_1.UpdateComplaintDto !== "undefined" && req_1.UpdateComplaintDto) === "function" ? _h : Object]),
    __metadata("design:returntype", typeof (_j = typeof Promise !== "undefined" && Promise) === "function" ? _j : Object)
], ComplaintController.prototype, "updateComplaint", null);
__decorate([
    (0, common_1.Patch)(':id/open'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Open complaint (change status from PENDING to OPEN)',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Complaint ID ', type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Complaint opened successfully',
        type: res_1.OpenComplaintResDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 409,
        description: 'Only PENDING complaints can be opened',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Complaint not found' }),
    (0, response_interceptor_1.Response)(res_1.OpenComplaintResDto, 'Complaint opened successfully'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", typeof (_k = typeof Promise !== "undefined" && Promise) === "function" ? _k : Object)
], ComplaintController.prototype, "openComplaint", null);
__decorate([
    (0, common_1.Patch)(':id/close'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Close complaint' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Complaint ID ', type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Complaint closed successfully',
        type: res_1.CloseComplaintResDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'Complaint is already closed' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Complaint not found' }),
    (0, response_interceptor_1.Response)(res_1.CloseComplaintResDto, 'Complaint closed successfully'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, typeof (_l = typeof req_1.CloseComplaintDto !== "undefined" && req_1.CloseComplaintDto) === "function" ? _l : Object, typeof (_m = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _m : Object]),
    __metadata("design:returntype", typeof (_o = typeof Promise !== "undefined" && Promise) === "function" ? _o : Object)
], ComplaintController.prototype, "closeComplaint", null);
__decorate([
    (0, common_1.Patch)(':id/reopen'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Reopen complaint (change status from CLOSE to OPEN)',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Complaint ID ', type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Complaint reopened successfully',
        type: res_1.ReopenComplaintResDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 409,
        description: 'Only CLOSED complaints can be reopened',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Complaint not found' }),
    (0, response_interceptor_1.Response)(res_1.ReopenComplaintResDto, 'Complaint reopened successfully'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", typeof (_p = typeof Promise !== "undefined" && Promise) === "function" ? _p : Object)
], ComplaintController.prototype, "reopenComplaint", null);
__decorate([
    (0, common_1.Delete)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Delete single or multiple complaints' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Complaints deleted successfully' }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'No complaints found with the provided IDs',
    }),
    (0, swagger_1.ApiResponse)({
        status: 409,
        description: 'Only PENDING complaints can be deleted',
    }),
    (0, response_interceptor_1.Response)(dto_1.EmptyResDto, 'Complaints deleted successfully'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_q = typeof req_1.DeleteComplaintDto !== "undefined" && req_1.DeleteComplaintDto) === "function" ? _q : Object]),
    __metadata("design:returntype", Promise)
], ComplaintController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/action-log'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Add action log to a complaint' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Complaint ID ', type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Action log added successfully',
        type: res_1.AddActionLogResDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 409,
        description: 'Cannot add action log (status validation failed)',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Complaint not found' }),
    (0, response_interceptor_1.Response)(res_1.AddActionLogResDto, 'Action log added successfully'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, typeof (_r = typeof req_1.CreateActionLogDto !== "undefined" && req_1.CreateActionLogDto) === "function" ? _r : Object]),
    __metadata("design:returntype", typeof (_s = typeof Promise !== "undefined" && Promise) === "function" ? _s : Object)
], ComplaintController.prototype, "addActionLog", null);
__decorate([
    (0, common_1.Get)(':id/action-log'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Get all action logs for a complaint (ordered by creation date, ascending)',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Complaint ID ', type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Action logs fetched successfully',
        type: [res_1.GetActionLogsResDto],
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Complaint not found' }),
    (0, response_interceptor_1.Response)(res_1.GetActionLogsResDto, 'Action logs fetched successfully'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", typeof (_t = typeof Promise !== "undefined" && Promise) === "function" ? _t : Object)
], ComplaintController.prototype, "getActionLogs", null);
exports.ComplaintController = ComplaintController = __decorate([
    (0, swagger_1.ApiTags)('Complaint Management'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('complaint'),
    __metadata("design:paramtypes", [typeof (_a = typeof complaint_service_1.ComplaintService !== "undefined" && complaint_service_1.ComplaintService) === "function" ? _a : Object])
], ComplaintController);


/***/ }),
/* 178 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(179), exports);
__exportStar(__webpack_require__(180), exports);
__exportStar(__webpack_require__(181), exports);
__exportStar(__webpack_require__(182), exports);
__exportStar(__webpack_require__(183), exports);
__exportStar(__webpack_require__(184), exports);


/***/ }),
/* 179 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateComplaintDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
class CreateComplaintDto {
}
exports.CreateComplaintDto = CreateComplaintDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Manufacturer code', example: 'TK0001' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(10),
    __metadata("design:type", String)
], CreateComplaintDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Complaint date', example: '2025-04-24' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: 'complaintDate must be in YYYY-MM-DD format',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateComplaintDto.prototype, "complaintDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Complaint time', example: '05:50' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^(?:0[1-9]|1\d|2[0-3]):[0-5]\d|00:(?:0[1-9]|[1-5]\d)$/, {
        message: 'complaintTime must be in HH:mm format and between 00:01 and 23:59',
    }),
    __metadata("design:type", String)
], CreateComplaintDto.prototype, "complaintTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Complaint type', example: 'Broken Product' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], CreateComplaintDto.prototype, "complaintType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Complaint description',
        example: 'Lorem Ipsum is simply dummy text',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateComplaintDto.prototype, "complaintDescription", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Concern person name',
        example: 'Rahul Patel',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], CreateComplaintDto.prototype, "concernPersonName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Contact number', example: '9588541023' }),
    (0, class_validator_1.Matches)(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], CreateComplaintDto.prototype, "contactNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Reference invoice number',
        example: '98745',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50),
    __metadata("design:type", String)
], CreateComplaintDto.prototype, "referenceInvoiceNo", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Invoice date', example: '2025-04-24' }),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: 'Invoice Date must be in YYYY-MM-DD format',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateComplaintDto.prototype, "invoiceDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Complaint by person name',
        example: 'Divyesh',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], CreateComplaintDto.prototype, "complaintBy", void 0);


/***/ }),
/* 180 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ComplaintQueryDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class ComplaintQueryDto {
    constructor() {
        this.page = 1;
        this.limit = 10;
    }
}
exports.ComplaintQueryDto = ComplaintQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], ComplaintQueryDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ComplaintQueryDto.prototype, "search", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 1 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], ComplaintQueryDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 10 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], ComplaintQueryDto.prototype, "limit", void 0);


/***/ }),
/* 181 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateComplaintDto = void 0;
const swagger_1 = __webpack_require__(127);
const create_complaint_dto_1 = __webpack_require__(179);
class UpdateComplaintDto extends (0, swagger_1.PartialType)(create_complaint_dto_1.CreateComplaintDto) {
}
exports.UpdateComplaintDto = UpdateComplaintDto;


/***/ }),
/* 182 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CloseComplaintDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
class CloseComplaintDto {
}
exports.CloseComplaintDto = CloseComplaintDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Closing remark',
        example: 'Issue resolved',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CloseComplaintDto.prototype, "closingRemark", void 0);


/***/ }),
/* 183 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateActionLogDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
class CreateActionLogDto {
}
exports.CreateActionLogDto = CreateActionLogDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Follow-up date',
        example: '2025-01-25',
    }),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: 'followUpDate must be in YYYY-MM-DD format',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateActionLogDto.prototype, "followUpDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Person responsible for follow-up',
        example: 'John Doe',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateActionLogDto.prototype, "followUpBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Contact person name',
        example: 'Jane Smith',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateActionLogDto.prototype, "contactPerson", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Description of the action',
        example: 'Follow-up call scheduled to discuss the issue',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateActionLogDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the complaint site was visited',
        example: false,
        default: false,
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateActionLogDto.prototype, "isVisited", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Date of visit (required if isVisited is true)',
        example: '2025-01-26',
    }),
    (0, class_validator_1.ValidateIf)((o) => o.isVisited === true),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: 'visitedDate must be in YYYY-MM-DD format',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateActionLogDto.prototype, "visitedDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Description of the visit',
        example: 'Visited the dealer location and inspected the product',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateActionLogDto.prototype, "visitDescription", void 0);


/***/ }),
/* 184 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeleteComplaintDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
class DeleteComplaintDto {
}
exports.DeleteComplaintDto = DeleteComplaintDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of complaint IDs to delete',
        type: [Number],
        example: [1, 2, 3],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayNotEmpty)(),
    (0, class_validator_1.IsInt)({ each: true }),
    __metadata("design:type", Array)
], DeleteComplaintDto.prototype, "ids", void 0);


/***/ }),
/* 185 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(186), exports);
__exportStar(__webpack_require__(187), exports);
__exportStar(__webpack_require__(188), exports);
__exportStar(__webpack_require__(189), exports);
__exportStar(__webpack_require__(190), exports);
__exportStar(__webpack_require__(191), exports);
__exportStar(__webpack_require__(192), exports);
__exportStar(__webpack_require__(193), exports);


/***/ }),
/* 186 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateComplaintResDto = void 0;
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
class CreateComplaintResDto {
}
exports.CreateComplaintResDto = CreateComplaintResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], CreateComplaintResDto.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'TK0001' }),
    __metadata("design:type", String)
], CreateComplaintResDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'D00001' }),
    __metadata("design:type", String)
], CreateComplaintResDto.prototype, "dealerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'D00001/1' }),
    __metadata("design:type", String)
], CreateComplaintResDto.prototype, "complaintNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-04-24' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], CreateComplaintResDto.prototype, "complaintDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '05:50' }),
    __metadata("design:type", Object)
], CreateComplaintResDto.prototype, "complaintTime", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'Broken Product' }),
    __metadata("design:type", String)
], CreateComplaintResDto.prototype, "complaintType", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Lorem Ipsum is simply dummy text' }),
    __metadata("design:type", Object)
], CreateComplaintResDto.prototype, "complaintDescription", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Rahul Patel' }),
    __metadata("design:type", Object)
], CreateComplaintResDto.prototype, "concernPersonName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '9588541023' }),
    __metadata("design:type", Object)
], CreateComplaintResDto.prototype, "contactNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '98745' }),
    __metadata("design:type", Object)
], CreateComplaintResDto.prototype, "referenceInvoiceNo", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '2025-04-24' }),
    __metadata("design:type", Object)
], CreateComplaintResDto.prototype, "invoiceDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Divyesh' }),
    __metadata("design:type", Object)
], CreateComplaintResDto.prototype, "complaintBy", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: enum_1.ComplaintStatusEnum.PENDING,
        enum: enum_1.ComplaintStatusEnum,
    }),
    __metadata("design:type", typeof (_c = typeof enum_1.ComplaintStatusEnum !== "undefined" && enum_1.ComplaintStatusEnum) === "function" ? _c : Object)
], CreateComplaintResDto.prototype, "status", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'Rahul Patel' }),
    __metadata("design:type", String)
], CreateComplaintResDto.prototype, "createdBy", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-04-24T05:50:00.000Z' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], CreateComplaintResDto.prototype, "createdAt", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-04-24T05:50:00.000Z' }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], CreateComplaintResDto.prototype, "updatedAt", void 0);


/***/ }),
/* 187 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ListComplaintResDto = exports.ComplaintListItemDto = void 0;
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
const dto_1 = __webpack_require__(145);
class ComplaintListItemDto {
}
exports.ComplaintListItemDto = ComplaintListItemDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], ComplaintListItemDto.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'D0001' }),
    __metadata("design:type", String)
], ComplaintListItemDto.prototype, "dealerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'D0001/1' }),
    __metadata("design:type", String)
], ComplaintListItemDto.prototype, "complaintNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-04-24' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], ComplaintListItemDto.prototype, "complaintDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '05:50' }),
    __metadata("design:type", String)
], ComplaintListItemDto.prototype, "complaintTime", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'Broken Product' }),
    __metadata("design:type", String)
], ComplaintListItemDto.prototype, "complaintType", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Detailed description of the complaint' }),
    __metadata("design:type", String)
], ComplaintListItemDto.prototype, "complaintDescription", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Rahul Patel' }),
    __metadata("design:type", String)
], ComplaintListItemDto.prototype, "concernPersonName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '9588541023' }),
    __metadata("design:type", String)
], ComplaintListItemDto.prototype, "contactNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Divyesh' }),
    __metadata("design:type", String)
], ComplaintListItemDto.prototype, "complaintBy", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: enum_1.ComplaintStatusEnum.PENDING,
        enum: enum_1.ComplaintStatusEnum,
    }),
    __metadata("design:type", typeof (_b = typeof enum_1.ComplaintStatusEnum !== "undefined" && enum_1.ComplaintStatusEnum) === "function" ? _b : Object)
], ComplaintListItemDto.prototype, "status", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '98745' }),
    __metadata("design:type", String)
], ComplaintListItemDto.prototype, "referenceInvoiceNo", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '2025-04-24' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], ComplaintListItemDto.prototype, "invoiceDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'admin-user-id' }),
    __metadata("design:type", String)
], ComplaintListItemDto.prototype, "createdBy", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-04-24T05:50:00.000Z' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], ComplaintListItemDto.prototype, "createdAt", void 0);
class ListComplaintResDto {
}
exports.ListComplaintResDto = ListComplaintResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: false }),
    __metadata("design:type", Boolean)
], ListComplaintResDto.prototype, "isError", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'Complaint list fetched successfully' }),
    __metadata("design:type", String)
], ListComplaintResDto.prototype, "message", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => ComplaintListItemDto),
    (0, swagger_1.ApiProperty)({ type: [ComplaintListItemDto] }),
    __metadata("design:type", Array)
], ListComplaintResDto.prototype, "data", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => dto_1.MetaDto),
    (0, swagger_1.ApiProperty)({ type: dto_1.MetaDto }),
    __metadata("design:type", typeof (_e = typeof dto_1.MetaDto !== "undefined" && dto_1.MetaDto) === "function" ? _e : Object)
], ListComplaintResDto.prototype, "meta", void 0);


/***/ }),
/* 188 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdatedListDto = void 0;
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
class UpdatedListDto {
}
exports.UpdatedListDto = UpdatedListDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], UpdatedListDto.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'TK0001/1' }),
    __metadata("design:type", String)
], UpdatedListDto.prototype, "complaintNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-04-24' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], UpdatedListDto.prototype, "complaintDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '05:50' }),
    __metadata("design:type", String)
], UpdatedListDto.prototype, "complaintTime", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'Broken Product' }),
    __metadata("design:type", String)
], UpdatedListDto.prototype, "complaintType", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Lorem Ipsum is simply dummy text' }),
    __metadata("design:type", String)
], UpdatedListDto.prototype, "complaintDescription", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Rahul Patel' }),
    __metadata("design:type", String)
], UpdatedListDto.prototype, "concernPersonName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '9588541023' }),
    __metadata("design:type", String)
], UpdatedListDto.prototype, "contactNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '98745' }),
    __metadata("design:type", String)
], UpdatedListDto.prototype, "referenceInvoiceNo", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '2025-04-24' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], UpdatedListDto.prototype, "invoiceDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'DLR001' }),
    __metadata("design:type", String)
], UpdatedListDto.prototype, "dealerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Divyesh' }),
    __metadata("design:type", String)
], UpdatedListDto.prototype, "complaintBy", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: enum_1.ComplaintStatusEnum.PENDING,
        enum: enum_1.ComplaintStatusEnum,
    }),
    __metadata("design:type", typeof (_c = typeof enum_1.ComplaintStatusEnum !== "undefined" && enum_1.ComplaintStatusEnum) === "function" ? _c : Object)
], UpdatedListDto.prototype, "status", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-04-24T05:50:00.000Z' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], UpdatedListDto.prototype, "updatedAt", void 0);


/***/ }),
/* 189 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OpenComplaintResDto = void 0;
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
class OpenComplaintResDto {
}
exports.OpenComplaintResDto = OpenComplaintResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], OpenComplaintResDto.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'TK0001/1' }),
    __metadata("design:type", String)
], OpenComplaintResDto.prototype, "complaintNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: enum_1.ComplaintStatusEnum.OPEN, enum: enum_1.ComplaintStatusEnum }),
    __metadata("design:type", typeof (_a = typeof enum_1.ComplaintStatusEnum !== "undefined" && enum_1.ComplaintStatusEnum) === "function" ? _a : Object)
], OpenComplaintResDto.prototype, "status", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-04-24T05:50:00.000Z' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], OpenComplaintResDto.prototype, "updatedAt", void 0);


/***/ }),
/* 190 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CloseComplaintResDto = void 0;
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
class CloseComplaintResDto {
}
exports.CloseComplaintResDto = CloseComplaintResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], CloseComplaintResDto.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'TK0001/1' }),
    __metadata("design:type", String)
], CloseComplaintResDto.prototype, "complaintNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: enum_1.ComplaintStatusEnum.CLOSE,
        enum: enum_1.ComplaintStatusEnum,
    }),
    __metadata("design:type", typeof (_a = typeof enum_1.ComplaintStatusEnum !== "undefined" && enum_1.ComplaintStatusEnum) === "function" ? _a : Object)
], CloseComplaintResDto.prototype, "status", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-04-24T05:50:00.000Z' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], CloseComplaintResDto.prototype, "updatedAt", void 0);


/***/ }),
/* 191 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReopenComplaintResDto = void 0;
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
class ReopenComplaintResDto {
}
exports.ReopenComplaintResDto = ReopenComplaintResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], ReopenComplaintResDto.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'TK0001/1' }),
    __metadata("design:type", String)
], ReopenComplaintResDto.prototype, "complaintNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: enum_1.ComplaintStatusEnum.OPEN, enum: enum_1.ComplaintStatusEnum }),
    __metadata("design:type", typeof (_a = typeof enum_1.ComplaintStatusEnum !== "undefined" && enum_1.ComplaintStatusEnum) === "function" ? _a : Object)
], ReopenComplaintResDto.prototype, "status", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-04-24T05:50:00.000Z' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], ReopenComplaintResDto.prototype, "updatedAt", void 0);


/***/ }),
/* 192 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AddActionLogResDto = void 0;
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
class AddActionLogResDto {
}
exports.AddActionLogResDto = AddActionLogResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], AddActionLogResDto.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 'D00001/1' }),
    __metadata("design:type", Number)
], AddActionLogResDto.prototype, "complaintId", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '2025-01-25' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], AddActionLogResDto.prototype, "followUpDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'John Doe' }),
    __metadata("design:type", String)
], AddActionLogResDto.prototype, "followUpBy", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Jane Smith' }),
    __metadata("design:type", String)
], AddActionLogResDto.prototype, "contactPerson", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Follow-up call scheduled' }),
    __metadata("design:type", String)
], AddActionLogResDto.prototype, "description", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: false }),
    __metadata("design:type", Boolean)
], AddActionLogResDto.prototype, "isVisited", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '2025-01-26' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], AddActionLogResDto.prototype, "visitedDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Visited the dealer location' }),
    __metadata("design:type", String)
], AddActionLogResDto.prototype, "visitDescription", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-01-22T10:30:00.000Z' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], AddActionLogResDto.prototype, "createdAt", void 0);


/***/ }),
/* 193 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetActionLogsResDto = void 0;
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
class GetActionLogsResDto {
}
exports.GetActionLogsResDto = GetActionLogsResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], GetActionLogsResDto.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], GetActionLogsResDto.prototype, "complaintId", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '2025-01-25' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], GetActionLogsResDto.prototype, "followUpDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'John Doe' }),
    __metadata("design:type", String)
], GetActionLogsResDto.prototype, "followUpBy", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Jane Smith' }),
    __metadata("design:type", String)
], GetActionLogsResDto.prototype, "contactPerson", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Follow-up call scheduled' }),
    __metadata("design:type", String)
], GetActionLogsResDto.prototype, "description", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: false }),
    __metadata("design:type", Boolean)
], GetActionLogsResDto.prototype, "isVisited", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '2025-01-26' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], GetActionLogsResDto.prototype, "visitedDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Visited the dealer location' }),
    __metadata("design:type", String)
], GetActionLogsResDto.prototype, "visitDescription", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-01-22T10:30:00.000Z' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], GetActionLogsResDto.prototype, "createdAt", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: '2025-01-22T10:30:00.000Z' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], GetActionLogsResDto.prototype, "updatedAt", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ example: false }),
    __metadata("design:type", Boolean)
], GetActionLogsResDto.prototype, "isClosingEntry", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Issue resolved' }),
    __metadata("design:type", String)
], GetActionLogsResDto.prototype, "closingRemark", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '2025-01-26T10:30:00.000Z' }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], GetActionLogsResDto.prototype, "closingDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Admin User' }),
    __metadata("design:type", String)
], GetActionLogsResDto.prototype, "closingBy", void 0);


/***/ }),
/* 194 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OrdersModule = void 0;
const common_1 = __webpack_require__(3);
const orders_controller_1 = __webpack_require__(195);
const orders_service_1 = __webpack_require__(196);
let OrdersModule = class OrdersModule {
};
exports.OrdersModule = OrdersModule;
exports.OrdersModule = OrdersModule = __decorate([
    (0, common_1.Module)({
        controllers: [orders_controller_1.OrdersController],
        providers: [orders_service_1.OrdersService],
    })
], OrdersModule);


/***/ }),
/* 195 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12, _13, _14, _15;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OrdersController = void 0;
const common_1 = __webpack_require__(3);
const swagger_1 = __webpack_require__(127);
const orders_service_1 = __webpack_require__(196);
const auth_1 = __webpack_require__(154);
const res_1 = __webpack_require__(197);
const interface_1 = __webpack_require__(30);
const req_1 = __webpack_require__(211);
const response_interceptor_1 = __webpack_require__(143);
const express_1 = __webpack_require__(173);
let OrdersController = class OrdersController {
    constructor(ordersService) {
        this.ordersService = ordersService;
    }
    async getList(req, query) {
        return await this.ordersService.getList(req, query);
    }
    async billingParty(req, query) {
        return await this.ordersService.billingParty(req, query);
    }
    async partyGroup(req, query) {
        return await this.ordersService.partyGroup(req, query);
    }
    async partyName(req, query) {
        return await this.ordersService.partyName(req, query);
    }
    async itemName(req, query) {
        return await this.ordersService.itemName(req, query);
    }
    async lotNo(req, query) {
        return await this.ordersService.lotNo(req, query);
    }
    async grade(req, query) {
        return await this.ordersService.grade(req, query);
    }
    async subGrade(req, query) {
        return await this.ordersService.subGrade(req, query);
    }
    async getRate(req, query) {
        return await this.ordersService.getRate(req, query);
    }
    async createOrder(req, dto) {
        return await this.ordersService.createOrder(dto, req);
    }
    exportExcel(req, manufacturerCode, res) {
        res.set({
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Expose-Headers': 'content-disposition',
            'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept, Authorization',
        });
        return this.ordersService.exportOrderListToExcel(req, manufacturerCode, res);
    }
    async getOrderConfigData(manufacturerCode) {
        return await this.ordersService.getOrderConfigData(manufacturerCode);
    }
    async getOrderData(req, manufacturerCode, id) {
        return await this.ordersService.getOrderData(req, manufacturerCode, id);
    }
    async updateOrder(req, manufacturerCode, id, dto) {
        return await this.ordersService.updateOrder(req, manufacturerCode, id, dto);
    }
};
exports.OrdersController = OrdersController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Get order list with features like filters, search and pagination',
    }),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.GetOrderListResDto,
        description: 'Order list fetched successfully',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _b : Object, typeof (_c = typeof req_1.GetOrderListReqDto !== "undefined" && req_1.GetOrderListReqDto) === "function" ? _c : Object]),
    __metadata("design:returntype", typeof (_d = typeof Promise !== "undefined" && Promise) === "function" ? _d : Object)
], OrdersController.prototype, "getList", null);
__decorate([
    (0, common_1.Get)('dropdown/billingParty'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Get dropdown for Billing party' }),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.BillingPartyDto,
        isArray: true,
        description: 'Billing party data fetched successfully',
    }),
    (0, response_interceptor_1.Response)(res_1.BillingPartyDto, 'Billing party data fetched successfully'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _e : Object, typeof (_f = typeof req_1.ManufacturerCodeDto !== "undefined" && req_1.ManufacturerCodeDto) === "function" ? _f : Object]),
    __metadata("design:returntype", typeof (_g = typeof Promise !== "undefined" && Promise) === "function" ? _g : Object)
], OrdersController.prototype, "billingParty", null);
__decorate([
    (0, common_1.Get)('dropdown/partyGroup'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Get dropdown for Party group' }),
    (0, response_interceptor_1.Response)(res_1.PartyGroupDto, 'Party group data fetched successfully'),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.PartyGroupDto,
        isArray: true,
        description: 'Party group data fetched successfully',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_h = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _h : Object, typeof (_j = typeof req_1.ManufacturerCodeDto !== "undefined" && req_1.ManufacturerCodeDto) === "function" ? _j : Object]),
    __metadata("design:returntype", typeof (_k = typeof Promise !== "undefined" && Promise) === "function" ? _k : Object)
], OrdersController.prototype, "partyGroup", null);
__decorate([
    (0, common_1.Get)('dropdown/partyName'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Get dropdown for Party name' }),
    (0, response_interceptor_1.Response)(res_1.PartyNameDto, 'Party name data fetched successfully'),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.PartyNameDto,
        isArray: true,
        description: 'Party name data fetched successfully',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_l = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _l : Object, typeof (_m = typeof req_1.GetDropDownPartyNameDto !== "undefined" && req_1.GetDropDownPartyNameDto) === "function" ? _m : Object]),
    __metadata("design:returntype", typeof (_o = typeof Promise !== "undefined" && Promise) === "function" ? _o : Object)
], OrdersController.prototype, "partyName", null);
__decorate([
    (0, common_1.Get)('dropdown/itemName'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Get dropdown for Item name' }),
    (0, response_interceptor_1.Response)(res_1.ItemNameDto, 'Item name data fetched successfully'),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.ItemNameDto,
        isArray: true,
        description: 'Item name data fetched successfully',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_p = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _p : Object, typeof (_q = typeof req_1.ManufacturerCodeDto !== "undefined" && req_1.ManufacturerCodeDto) === "function" ? _q : Object]),
    __metadata("design:returntype", typeof (_r = typeof Promise !== "undefined" && Promise) === "function" ? _r : Object)
], OrdersController.prototype, "itemName", null);
__decorate([
    (0, common_1.Get)('dropdown/lotNo'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Get dropdown for Lot number' }),
    (0, response_interceptor_1.Response)(res_1.LotNoDTO, 'Lot number data fetched successfully'),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.LotNoDTO,
        isArray: true,
        description: 'Lot number data fetched successfully',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_s = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _s : Object, typeof (_t = typeof req_1.GetDropDownLotNoDto !== "undefined" && req_1.GetDropDownLotNoDto) === "function" ? _t : Object]),
    __metadata("design:returntype", typeof (_u = typeof Promise !== "undefined" && Promise) === "function" ? _u : Object)
], OrdersController.prototype, "lotNo", null);
__decorate([
    (0, common_1.Get)('dropdown/grade'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Get dropdown for Grade' }),
    (0, response_interceptor_1.Response)(res_1.GradeDto, 'Grade data fetched successfully'),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.GradeDto,
        isArray: true,
        description: 'Grade data fetched successfully',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_v = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _v : Object, typeof (_w = typeof req_1.ManufacturerCodeDto !== "undefined" && req_1.ManufacturerCodeDto) === "function" ? _w : Object]),
    __metadata("design:returntype", typeof (_x = typeof Promise !== "undefined" && Promise) === "function" ? _x : Object)
], OrdersController.prototype, "grade", null);
__decorate([
    (0, common_1.Get)('dropdown/subGrade'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Get dropdown for Sub Grade' }),
    (0, response_interceptor_1.Response)(res_1.SubGradeDto, 'Sub grade data fetched successfully'),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.SubGradeDto,
        isArray: true,
        description: 'Sub grade data fetched successfully',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_y = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _y : Object, typeof (_z = typeof req_1.GetDropDownSubGradeDto !== "undefined" && req_1.GetDropDownSubGradeDto) === "function" ? _z : Object]),
    __metadata("design:returntype", typeof (_0 = typeof Promise !== "undefined" && Promise) === "function" ? _0 : Object)
], OrdersController.prototype, "subGrade", null);
__decorate([
    (0, common_1.Get)('dropdown/rate'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, response_interceptor_1.Response)(res_1.RateDto, 'Rate data fetched successfully'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get Rate details based on manufacturer, item, grade and sub grade',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Rate data fetched successfully',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_1 = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _1 : Object, typeof (_2 = typeof req_1.GetDropDownRateDto !== "undefined" && req_1.GetDropDownRateDto) === "function" ? _2 : Object]),
    __metadata("design:returntype", typeof (_3 = typeof Promise !== "undefined" && Promise) === "function" ? _3 : Object)
], OrdersController.prototype, "getRate", null);
__decorate([
    (0, common_1.Post)('create'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Add new order' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Order created successfully',
        type: res_1.CreateOrderResDto,
    }),
    (0, response_interceptor_1.Response)(res_1.CreateOrderResDto, 'Order created successfully'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_4 = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _4 : Object, typeof (_5 = typeof req_1.CreateOrderDto !== "undefined" && req_1.CreateOrderDto) === "function" ? _5 : Object]),
    __metadata("design:returntype", typeof (_6 = typeof Promise !== "undefined" && Promise) === "function" ? _6 : Object)
], OrdersController.prototype, "createOrder", null);
__decorate([
    (0, common_1.Get)('excel/export/:manufacturerCode'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Export order list to Excel file in .xlsx format',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Order list exported to Excel successfully',
    }),
    (0, swagger_1.ApiParam)({
        name: 'manufacturerCode',
        description: 'manufacturerCode code of the dealer ',
        type: String,
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('manufacturerCode')),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_7 = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _7 : Object, String, typeof (_8 = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _8 : Object]),
    __metadata("design:returntype", typeof (_9 = typeof Promise !== "undefined" && Promise) === "function" ? _9 : Object)
], OrdersController.prototype, "exportExcel", null);
__decorate([
    (0, common_1.Get)('orderConfig/:manufacturerCode'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Order Configuration list by manufacturer code' }),
    (0, swagger_1.ApiParam)({
        name: 'manufacturerCode',
        description: 'Manufacturer code',
        example: 'CMPM0001',
        type: String,
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Order Configuration list fetched successfully',
        type: res_1.OrderConfigResDto,
    }),
    (0, response_interceptor_1.Response)(res_1.OrderConfigResDto, 'Order Configuration list fetched successfully'),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", typeof (_10 = typeof Promise !== "undefined" && Promise) === "function" ? _10 : Object)
], OrdersController.prototype, "getOrderConfigData", null);
__decorate([
    (0, common_1.Get)(':manufacturerCode/:id'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, response_interceptor_1.Response)(res_1.EditOrderDataResDto, 'Order data fetched successfully'),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.EditOrderDataResDto,
        description: 'Order data fetched successfully',
    }),
    (0, swagger_1.ApiOperation)({
        summary: 'Get single order data for edit',
    }),
    (0, swagger_1.ApiParam)({
        name: 'manufacturerCode',
        description: 'manufacturerCode code of the dealer ',
        type: String,
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the order (order number).',
        type: String,
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('manufacturerCode')),
    __param(2, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_11 = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _11 : Object, String, String]),
    __metadata("design:returntype", typeof (_12 = typeof Promise !== "undefined" && Promise) === "function" ? _12 : Object)
], OrdersController.prototype, "getOrderData", null);
__decorate([
    (0, common_1.Patch)(':manufacturerCode/:id'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Update order' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Order updated successfully',
        type: res_1.updateOrderResDto,
    }),
    (0, swagger_1.ApiParam)({
        name: 'manufacturerCode',
        description: 'ManufacturerCode code of the dealer ',
        type: String,
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the order (order number).',
        type: String,
    }),
    (0, response_interceptor_1.Response)(res_1.updateOrderResDto, 'Order updated successfully'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('manufacturerCode')),
    __param(2, (0, common_1.Param)('id')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_13 = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _13 : Object, String, String, typeof (_14 = typeof req_1.updateOrderDto !== "undefined" && req_1.updateOrderDto) === "function" ? _14 : Object]),
    __metadata("design:returntype", typeof (_15 = typeof Promise !== "undefined" && Promise) === "function" ? _15 : Object)
], OrdersController.prototype, "updateOrder", null);
exports.OrdersController = OrdersController = __decorate([
    (0, swagger_1.ApiTags)('Order Management'),
    (0, common_1.Controller)('orders'),
    __metadata("design:paramtypes", [typeof (_a = typeof orders_service_1.OrdersService !== "undefined" && orders_service_1.OrdersService) === "function" ? _a : Object])
], OrdersController);


/***/ }),
/* 196 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OrdersService = void 0;
const common_1 = __webpack_require__(3);
const logger_1 = __webpack_require__(6);
const repository_1 = __webpack_require__(70);
const enum_1 = __webpack_require__(15);
const entities_1 = __webpack_require__(11);
const exceljs_1 = __webpack_require__(162);
let OrdersService = class OrdersService {
    constructor(dealerRepository, dealerOrderRepository, manufacturerRepository, billingPartyRequestApprovalRepository, partyGroupRepository, partyMappingRepository, itemRepository, lotRepository, gradeRepository, subGradeRepository, priceListRepository, partyRepository, orderConfigRepository) {
        this.dealerRepository = dealerRepository;
        this.dealerOrderRepository = dealerOrderRepository;
        this.manufacturerRepository = manufacturerRepository;
        this.billingPartyRequestApprovalRepository = billingPartyRequestApprovalRepository;
        this.partyGroupRepository = partyGroupRepository;
        this.partyMappingRepository = partyMappingRepository;
        this.itemRepository = itemRepository;
        this.lotRepository = lotRepository;
        this.gradeRepository = gradeRepository;
        this.subGradeRepository = subGradeRepository;
        this.priceListRepository = priceListRepository;
        this.partyRepository = partyRepository;
        this.orderConfigRepository = orderConfigRepository;
        this.selectedColumn = [
            'orders.orderNumber AS orderNumber',
            'orders.orderRefNumber AS orderRefNumber',
            'billingParty.partyName AS billingPartyName',
            'party.partyName AS partyName',
            'party.address AS address',
            'partyGroup.groupName AS partyGroup',
            'item.itemName AS itemName',
            'orders.orderStatus AS status',
            'orders.orderDate AS orderDate',
            'orders.lotNumber AS lotNumber',
            'grade.gradeName AS grade',
            'subGrade.subGradeName AS subGrade',
            'orders.boxPieces AS boxPieces',
            'orders.itemQuantity AS quantity',
            'orders.copsPieces AS copsPieces',
            'orders.itemRate AS rate',
            'orders.orderRemark AS remark',
            'orders.itemDesign AS design',
            'orders.itemColor AS color',
            'orders.shadeName AS shade',
            'orders.beamEnds AS ends',
            'orders.beamWidth AS width',
            'orders.beamLength AS length',
            'orders.approvedByName AS approvedByName',
            'orders.approvedQuantity AS approvedQuantity',
        ];
        this.excelColumns = [
            { header: 'SR. NO.', key: 'srNo', width: 10 },
            { header: 'ORDER NO.', key: 'orderNumber', width: 20 },
            { header: 'BILLING PARTY', key: 'billingPartyName', width: 20 },
            { header: 'ORDER REF NO.', key: 'orderRefNumber', width: 20 },
            { header: 'PARTY GROUP', key: 'partyGroup', width: 20 },
            { header: 'PARTY NAME', key: 'partyName', width: 20 },
            { header: 'ADDRESS', key: 'address', width: 20 },
            { header: 'ITEM NAME', key: 'itemName', width: 20 },
            { header: 'LOT NO.', key: 'lotNumber', width: 20 },
            { header: 'GRADE', key: 'grade', width: 20 },
            { header: 'SUB GRADE', key: 'subGrade', width: 20 },
            { header: 'PIECES/BOX', key: 'boxPieces', width: 20 },
            { header: 'QUANTITY IN KGS', key: 'quantityInKgs', width: 20 },
            { header: 'APPROVED QUANTITY', key: 'approvedQuantity', width: 20 },
            { header: 'APPROVED BY', key: 'approvedByName', width: 20 },
            { header: 'ORDER DATE', key: 'orderDate', width: 20 },
            { header: 'COPS/CHEESE', key: 'copsCheese', width: 20 },
            { header: 'RATE', key: 'rate', width: 20 },
            { header: 'REMARK', key: 'remark', width: 20 },
            { header: 'DESIGN', key: 'design', width: 20 },
            { header: 'COLOR', key: 'color', width: 20 },
            { header: 'SHADE', key: 'shade', width: 20 },
            { header: 'ENDS', key: 'ends', width: 20 },
            { header: 'WIDTH', key: 'width', width: 20 },
            { header: 'LENGTH', key: 'length', width: 20 },
            { header: 'STATUS', key: 'status', width: 20 },
        ];
    }
    getOrderListFnc(manufacturerCode) {
        try {
            const qb = this.dealerOrderRepository
                .createQueryBuilder('orders')
                .leftJoin('orders.party', 'party', 'orders.partyCode = party.partyCode AND orders.manufacturerCode = party.manufacturerCode')
                .leftJoin('orders.item', 'item', 'orders.itemCode = item.itemCode AND orders.manufacturerCode = item.manufacturerCode')
                .leftJoin('orders.partyGroup', 'partyGroup', 'orders.groupCode = partyGroup.groupCode AND orders.manufacturerCode = partyGroup.manufacturerCode')
                .leftJoin('orders.billingParty', 'billingParty', 'orders.billingPartyId = billingParty.id AND orders.dealerCode = billingParty.dealerCode')
                .leftJoin('orders.grade', 'grade', 'orders.itemGrade = grade.gradeCode AND orders.manufacturerCode = grade.manufacturerCode')
                .leftJoin('orders.subGrade', 'subGrade', 'orders.subGradeCode = subGrade.subGradeCode AND orders.manufacturerCode = subGrade.manufacturerCode');
            qb.where('orders.manufacturerCode = :manufacturerCode', {
                manufacturerCode,
            });
            qb.select(this.selectedColumn);
            return qb;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
    async validateManufacturer(manufacturerCode) {
        const manufacturer = await this.manufacturerRepository.findOne({
            where: { manufacturerCode },
        });
        if (!manufacturer) {
            throw new common_1.BadRequestException(`Invalid manufacturer code: ${manufacturerCode}`);
        }
        return manufacturer;
    }
    async validateDealer(dealerCode, manufacturerCode) {
        const dealer = await this.dealerRepository.findOne({
            where: { dealerCode },
        });
        if (!dealer || !dealer.manufacturerCodes?.includes(manufacturerCode)) {
            throw new common_1.BadRequestException(`Invalid manufacturer code for this dealer: ${manufacturerCode}`);
        }
        return dealer;
    }
    async getList(req, query) {
        try {
            const { status, page = 1, limit = 10, search } = query;
            const { manufacturerCode } = await this.validateManufacturer(query.manufacturerCode);
            const dealerCode = req.user.id;
            await this.validateDealer(dealerCode, manufacturerCode);
            const qb = this.getOrderListFnc(manufacturerCode);
            if (status) {
                qb.andWhere('orders.orderStatus = :status', { status });
            }
            if (search) {
                qb.andWhere('(LOWER(orders.orderNumber) LIKE LOWER(:search) OR LOWER(billingParty.partyName) LIKE LOWER(:search))', {
                    search: `%${search}%`,
                });
            }
            const total = await qb.getCount();
            qb.offset((Number(page) - 1) * Number(limit)).limit(Number(limit));
            const data = await qb.getRawMany();
            return {
                isError: false,
                message: 'Order list fetched successfully',
                data,
                meta: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    totalPages: Math.ceil(total / Number(limit)),
                },
            };
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
    async billingParty(req, query) {
        try {
            const { manufacturerCode } = await this.validateManufacturer(query.manufacturerCode);
            const dealerCd = req.user.id;
            const { dealerCode } = await this.validateDealer(dealerCd, manufacturerCode);
            const billingPartyData = await this.billingPartyRequestApprovalRepository
                .createQueryBuilder('approval')
                .innerJoin('approval.billingParty', 'billingParty')
                .where('approval.manufacturerCode = :manufacturerCode', {
                manufacturerCode,
            })
                .andWhere('approval.dealerCode = :dealerCode', {
                dealerCode: dealerCode,
            })
                .andWhere('approval.approvalStatus = :status', {
                status: enum_1.BillingPartyApprovalStatus.APPROVED,
            })
                .select(['billingParty.id AS id', 'billingParty.partyName AS name'])
                .getRawMany();
            return billingPartyData;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
    async partyGroup(req, query) {
        try {
            const { manufacturerCode } = await this.validateManufacturer(query.manufacturerCode);
            const dealerCd = req.user.id;
            const { dealerCode } = await this.validateDealer(dealerCd, manufacturerCode);
            const partyGroupData = await this.partyMappingRepository
                .createQueryBuilder('mapping')
                .innerJoin('mapping.partyGroup', 'partyGroup', `
            partyGroup.MNF_CODE = mapping.MNF_CODE
          `)
                .where('mapping.manufacturerCode = :manufacturerCode', {
                manufacturerCode,
            })
                .andWhere('mapping.dealerCode = :dealerCode', {
                dealerCode,
            })
                .select([
                'partyGroup.groupCode AS groupCode',
                'partyGroup.groupName AS groupName',
            ])
                .distinct()
                .getRawMany();
            return partyGroupData;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
    async partyName(req, query) {
        try {
            const dealerCd = req.user.id;
            const { manufacturerCode } = await this.validateManufacturer(query.manufacturerCode);
            const { dealerCode } = await this.validateDealer(dealerCd, manufacturerCode);
            const partyData = await this.partyMappingRepository
                .createQueryBuilder('mapping')
                .innerJoin(entities_1.PartyEntity, 'party', `
          mapping.ADR_CODE = party.ADR_CODE
          AND mapping.MNF_CODE = party.MNF_CODE
          `)
                .where('mapping.manufacturerCode = :manufacturerCode', {
                manufacturerCode,
            })
                .andWhere('mapping.groupCode = :partyGroupCode', {
                partyGroupCode: query.partyGroupCode,
            })
                .andWhere('mapping.dealerCode = :dealerCode', {
                dealerCode,
            })
                .select([
                'party.partyCode AS partyCode',
                'party.partyName AS partyName',
                'party.address AS address',
            ])
                .getRawMany();
            return partyData;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
    async itemName(req, query) {
        try {
            const { manufacturerCode } = await this.validateManufacturer(query.manufacturerCode);
            const dealerCd = req.user.id;
            await this.validateDealer(dealerCd, manufacturerCode);
            const itemNameData = await this.itemRepository.find({
                where: {
                    manufacturerCode: manufacturerCode,
                    isActive: true,
                },
                select: ['itemCode', 'itemName'],
            });
            return itemNameData;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
    async lotNo(req, query) {
        try {
            const itemCode = query.itemCode;
            const { manufacturerCode } = await this.validateManufacturer(query.manufacturerCode);
            const dealerCd = req.user.id;
            await this.validateDealer(dealerCd, manufacturerCode);
            const lotNumberData = await this.lotRepository
                .createQueryBuilder('lot')
                .where('lot.manufacturerCode = :manufacturerCode', { manufacturerCode })
                .andWhere('lot.itemCode = :itemCode', { itemCode })
                .andWhere('lot.isActive = :isActive', { isActive: true })
                .select(['lot.lotNumber AS lotNumber'])
                .getRawMany();
            return lotNumberData.map((i) => ({
                lotNumber: i.lotNumber,
                lotName: i.lotNumber,
            }));
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
    async grade(req, query) {
        try {
            const { manufacturerCode } = await this.validateManufacturer(query.manufacturerCode);
            const dealerCd = req.user.id;
            await this.validateDealer(dealerCd, manufacturerCode);
            const gradeData = await this.gradeRepository.find({
                where: {
                    manufacturerCode: manufacturerCode,
                },
                select: ['gradeCode', 'gradeName'],
            });
            return gradeData;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
    async subGrade(req, query) {
        try {
            const gradeCode = query.gradeCode;
            const { manufacturerCode } = await this.validateManufacturer(query.manufacturerCode);
            const dealerCd = req.user.id;
            await this.validateDealer(dealerCd, manufacturerCode);
            const subGradeData = await this.subGradeRepository.find({
                where: {
                    manufacturerCode: manufacturerCode,
                    gradeCode: gradeCode,
                },
                select: ['subGradeCode', 'subGradeName', 'rateDifference'],
            });
            return subGradeData;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
    async getRate(req, query) {
        try {
            const itemCode = query.itemCode;
            const gradeName = query.gradeName;
            const subGradeCode = query.subGradeCode;
            const { manufacturerCode } = await this.validateManufacturer(query.manufacturerCode);
            const dealerCd = req.user.id;
            await this.validateDealer(dealerCd, manufacturerCode);
            const rateData = await this.priceListRepository
                .createQueryBuilder('price')
                .where('price.manufacturerCode = :manufacturerCode', {
                manufacturerCode,
            })
                .andWhere('price.itemCode = :itemCode', { itemCode })
                .andWhere('price.gradeName = :gradeName', { gradeName })
                .andWhere('price.subGradeCode = :subGradeCode', { subGradeCode })
                .getOne();
            if (!rateData) {
                throw new common_1.BadRequestException('Rate not found');
            }
            return {
                itemRate: Number(rateData.itemRate),
            };
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
    async createOrder(dto, req) {
        try {
            const dealerCd = req.user.id;
            const { manufacturerCode } = await this.validateManufacturer(dto.manufacturerCode);
            const { dealerCode } = await this.validateDealer(dealerCd, manufacturerCode);
            const lastOrder = await this.dealerOrderRepository
                .createQueryBuilder('order')
                .where('order.dealerCode = :dealerCode', { dealerCode })
                .orderBy('order.createdAt', 'DESC')
                .getOne();
            const nextSequence = lastOrder ? lastOrder.orderNumber1 + 1 : 1;
            const orderNumber = `${dealerCode}/${nextSequence}`;
            const order = this.dealerOrderRepository.create({
                ...dto,
                manufacturerCode,
                dealerCode,
                orderNumber,
                orderNumber1: nextSequence,
                orderDate: new Date(),
                itemRate: dto?.rate,
                mrpRate: dto?.rate,
                itemAmount: dto?.itemQuantity * dto?.rate,
                orderStatus: enum_1.DealerOrderStatusEnum.PENDING,
                approvedQuantity: 0,
            });
            const savedOrder = await this.dealerOrderRepository.save(order);
            return savedOrder;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
    async exportOrderListToExcel(req, manufacturerCd, res) {
        try {
            const { manufacturerCode } = await this.validateManufacturer(manufacturerCd);
            const dealerCd = req.user.id;
            await this.validateDealer(dealerCd, manufacturerCode);
            const qb = this.getOrderListFnc(manufacturerCode);
            const rawData = await qb.orderBy('orders.createdAt', 'DESC').getRawMany();
            const workbook = new exceljs_1.Workbook();
            const worksheet = workbook.addWorksheet('Orders List');
            worksheet.columns = this.excelColumns;
            rawData.forEach((item, index) => {
                worksheet.addRow({
                    srNo: index + 1,
                    ...item,
                });
            });
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            const fileName = `Orders_${new Date()
                .toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' })
                .replace(' ', 'T')
                .replace(/:/g, '-')}.xlsx`;
            res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
            await workbook.xlsx.write(res);
            res.end();
        }
        catch (error) {
            logger_1.Logger.error(error.message, error.stack, 'exportOrderListToExcel');
            throw error;
        }
    }
    async getOrderConfigData(manufacturerCode) {
        try {
            await this.validateManufacturer(manufacturerCode);
            const orderConfig = await this.orderConfigRepository.findOne({
                where: { manufacturerCode },
            });
            if (!orderConfig) {
                throw new common_1.NotFoundException('Order configuration not found');
            }
            return orderConfig;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
    async getOrderData(req, manufacturerCode, id) {
        const dealerCd = req.user.id;
        await this.validateManufacturer(manufacturerCode);
        const { dealerCode } = await this.validateDealer(dealerCd, manufacturerCode);
        const orderId = `${manufacturerCode}_${dealerCode}/${id}`;
        const order = await this.dealerOrderRepository
            .createQueryBuilder('order')
            .leftJoin('order.billingParty', 'billingParty')
            .leftJoin('order.partyGroup', 'pg', 'pg.manufacturerCode = order.manufacturerCode AND pg.groupCode = order.groupCode')
            .leftJoin('order.party', 'p', 'p.manufacturerCode = order.manufacturerCode AND p.partyCode = order.partyCode')
            .leftJoin('order.item', 'i', 'i.manufacturerCode = order.manufacturerCode AND i.itemCode = order.itemCode')
            .leftJoin('order.grade', 'g', 'g.manufacturerCode = order.manufacturerCode AND g.gradeCode = order.itemGrade')
            .leftJoin('order.subGrade', 'sg', 'sg.manufacturerCode = order.manufacturerCode AND sg.subGradeCode = order.subGradeCode')
            .leftJoin('order.lot', 'lot', 'lot.manufacturerCode = order.manufacturerCode AND lot.lotNumber = order.lotNumber')
            .where('order.id = :orderId', { orderId })
            .select([
            'order.id AS id',
            'order.manufacturerCode AS manufacturerCode',
            'order.dealerCode AS dealerCode',
            'order.orderNumber AS orderNumber',
            'order.orderDate AS orderDate',
            'order.boxPieces AS boxPieces',
            'order.itemQuantity AS itemQuantity',
            'order.copsPieces AS copsPieces',
            'order.itemRate AS itemRate',
            'order.mrpRate AS mrpRate',
            'order.itemAmount AS itemAmount',
            'order.entryDate AS entryDate',
            'order.orderStatus AS orderStatus',
            'order.approvalDate AS approvalDate',
            'order.orderRemark AS orderRemark',
            'order.groupCode AS groupCode',
            'order.partyCode AS partyCode',
            'order.orderRefNumber AS orderRefNumber',
            'order.approvalStatus AS approvalStatus',
            'order.approvedByName AS approvedByName',
            'order.approvedQuantity AS approvedQuantity',
            'order.agePercentage AS agePercentage',
            'order.itemDesign AS itemDesign',
            'order.itemColor AS itemColor',
            'order.shadeName AS shadeName',
            'order.beamEnds AS beamEnds',
            'order.beamWidth AS beamWidth',
            'order.beamLength AS beamLength',
            'billingParty.id AS billingPartyId',
            'billingParty.partyName AS billingPartyName',
            'pg.groupCode AS groupCode',
            'pg.groupName AS groupName',
            'p.partyCode AS partyCode',
            'p.partyName AS partyName',
            'p.address AS address',
            'i.itemCode AS itemCode',
            'i.itemName AS itemName',
            'g.gradeCode AS gradeCode',
            'g.gradeName AS gradeName',
            'sg.subGradeCode AS subGradeCode',
            'sg.subGradeName AS subGradeName',
            'lot.lotNumber AS lotNumber',
        ])
            .getRawOne();
        if (!order) {
            throw new common_1.NotFoundException('Order not found on this id');
        }
        return {
            ...order,
            billingParty: order.billingPartyId
                ? {
                    id: order.billingPartyId,
                    name: order.billingPartyName,
                }
                : null,
            partyGroup: order.groupCode
                ? {
                    groupCode: order.groupCode,
                    groupName: order.groupName,
                }
                : null,
            partyName: order.partyCode
                ? {
                    partyCode: order.partyCode,
                    partyName: order.partyName,
                    address: order.address,
                }
                : null,
            itemName: order.itemCode
                ? {
                    itemCode: order.itemCode,
                    itemName: order.itemName,
                }
                : null,
            grade: order.gradeCode
                ? {
                    gradeCode: order.gradeCode,
                    gradeName: order.gradeName,
                }
                : null,
            subGrade: order.subGradeCode
                ? {
                    subGradeCode: order.subGradeCode,
                    subGradeName: order.subGradeName,
                }
                : null,
            lotNumber: order.lotNumber
                ? {
                    lotNumber: order.lotNumber,
                    lotName: order.lotNumber,
                }
                : null,
        };
    }
    async updateOrder(req, manufacturerCode, id, dto) {
        try {
            const dealerCode = String(req.user.id);
            await this.validateManufacturer(manufacturerCode);
            await this.validateDealer(dealerCode, manufacturerCode);
            const orderId = `${manufacturerCode}_${dealerCode}/${id}`;
            const order = await this.dealerOrderRepository.findOne({
                where: { id: orderId },
            });
            if (!order) {
                throw new common_1.NotFoundException('Order not found on this id');
            }
            const { rate, ...restDto } = dto;
            this.dealerOrderRepository.merge(order, restDto);
            if (rate !== undefined) {
                order.itemRate = rate;
                order.mrpRate = rate;
            }
            const quantity = dto.itemQuantity ?? order.itemQuantity;
            const itemRate = rate ?? order.itemRate;
            order.itemAmount = quantity * itemRate;
            const result = await this.dealerOrderRepository.save(order);
            return result;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'OrdersService');
            throw error;
        }
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof repository_1.DealerRepository !== "undefined" && repository_1.DealerRepository) === "function" ? _a : Object, typeof (_b = typeof repository_1.DealerOrderRepository !== "undefined" && repository_1.DealerOrderRepository) === "function" ? _b : Object, typeof (_c = typeof repository_1.ManufacturerRepository !== "undefined" && repository_1.ManufacturerRepository) === "function" ? _c : Object, typeof (_d = typeof repository_1.BillingPartyRequestApprovalRepository !== "undefined" && repository_1.BillingPartyRequestApprovalRepository) === "function" ? _d : Object, typeof (_e = typeof repository_1.PartyGroupRepository !== "undefined" && repository_1.PartyGroupRepository) === "function" ? _e : Object, typeof (_f = typeof repository_1.PartyMappingRepository !== "undefined" && repository_1.PartyMappingRepository) === "function" ? _f : Object, typeof (_g = typeof repository_1.ItemRepository !== "undefined" && repository_1.ItemRepository) === "function" ? _g : Object, typeof (_h = typeof repository_1.LotRepository !== "undefined" && repository_1.LotRepository) === "function" ? _h : Object, typeof (_j = typeof repository_1.GradeRepository !== "undefined" && repository_1.GradeRepository) === "function" ? _j : Object, typeof (_k = typeof repository_1.SubGradeRepository !== "undefined" && repository_1.SubGradeRepository) === "function" ? _k : Object, typeof (_l = typeof repository_1.PriceListRepository !== "undefined" && repository_1.PriceListRepository) === "function" ? _l : Object, typeof (_m = typeof repository_1.PartyRepository !== "undefined" && repository_1.PartyRepository) === "function" ? _m : Object, typeof (_o = typeof repository_1.OrderConfigRepository !== "undefined" && repository_1.OrderConfigRepository) === "function" ? _o : Object])
], OrdersService);


/***/ }),
/* 197 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(198), exports);
__exportStar(__webpack_require__(199), exports);
__exportStar(__webpack_require__(200), exports);
__exportStar(__webpack_require__(201), exports);
__exportStar(__webpack_require__(202), exports);
__exportStar(__webpack_require__(203), exports);
__exportStar(__webpack_require__(204), exports);
__exportStar(__webpack_require__(205), exports);
__exportStar(__webpack_require__(206), exports);
__exportStar(__webpack_require__(207), exports);
__exportStar(__webpack_require__(208), exports);
__exportStar(__webpack_require__(209), exports);
__exportStar(__webpack_require__(210), exports);


/***/ }),
/* 198 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetOrderListResDto = exports.OrderDataDto = void 0;
const swagger_1 = __webpack_require__(127);
const dto_1 = __webpack_require__(145);
const enum_1 = __webpack_require__(15);
const class_transformer_1 = __webpack_require__(128);
class OrderDataDto {
}
exports.OrderDataDto = OrderDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'CMPM0001_D00001/1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "orderNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Billing Party 360' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "billingPartyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'REF-2026-001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "orderRefNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Group 1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "partyGroup", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Party 1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "partyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Shree Ram Traders' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Item 1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "itemName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'LOT-00001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "lotNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Grade 1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "grade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Sub Grade A' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "subGrade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 50 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], OrderDataDto.prototype, "boxPieces", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1000 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], OrderDataDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-03-03T10:15:30.000Z' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], OrderDataDto.prototype, "orderDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 500 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], OrderDataDto.prototype, "copsPieces", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 250.75 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], OrderDataDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Urgent delivery required' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "remark", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Floral Pattern' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "design", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Red' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Dark Red' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "shade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 20 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], OrderDataDto.prototype, "ends", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 44 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], OrderDataDto.prototype, "width", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], OrderDataDto.prototype, "length", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: enum_1.DealerOrderStatusEnum.APPROVED }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 900 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], OrderDataDto.prototype, "approvedQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Rajesh Sharma' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDataDto.prototype, "approvedByName", void 0);
class GetOrderListResDto {
}
exports.GetOrderListResDto = GetOrderListResDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: Boolean, example: false }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Boolean)
], GetOrderListResDto.prototype, "isError", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, example: 'Order list fetched successfully' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GetOrderListResDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [OrderDataDto] }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Array)
], GetOrderListResDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: dto_1.MetaDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_b = typeof dto_1.MetaDto !== "undefined" && dto_1.MetaDto) === "function" ? _b : Object)
], GetOrderListResDto.prototype, "meta", void 0);


/***/ }),
/* 199 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BillingPartyDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class BillingPartyDto {
}
exports.BillingPartyDto = BillingPartyDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '1',
        description: 'Unique billing party identifier',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], BillingPartyDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Billing Party 360',
        description: 'Billing party name',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], BillingPartyDto.prototype, "name", void 0);


/***/ }),
/* 200 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GradeDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class GradeDto {
}
exports.GradeDto = GradeDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'GCMP01',
        description: 'Grade code',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GradeDto.prototype, "gradeCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Grade 1',
        description: 'Grade name',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GradeDto.prototype, "gradeName", void 0);


/***/ }),
/* 201 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ItemNameDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class ItemNameDto {
}
exports.ItemNameDto = ItemNameDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'ITM001',
        description: 'Unique item code',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], ItemNameDto.prototype, "itemCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Steel Rod',
        description: 'Item name',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], ItemNameDto.prototype, "itemName", void 0);


/***/ }),
/* 202 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LotNoDTO = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class LotNoDTO {
}
exports.LotNoDTO = LotNoDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'LOT-00001',
        description: 'Lot number',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], LotNoDTO.prototype, "lotNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'LOT-00001',
        description: 'Lot name',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], LotNoDTO.prototype, "lotName", void 0);


/***/ }),
/* 203 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PartyGroupDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class PartyGroupDto {
}
exports.PartyGroupDto = PartyGroupDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'G001',
        description: 'Party group code',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], PartyGroupDto.prototype, "groupCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Group 1',
        description: 'Party group name',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], PartyGroupDto.prototype, "groupName", void 0);


/***/ }),
/* 204 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PartyNameDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class PartyNameDto {
}
exports.PartyNameDto = PartyNameDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'P00001',
        description: 'Unique party code',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], PartyNameDto.prototype, "partyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Party 1',
        description: 'Party name',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], PartyNameDto.prototype, "partyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Ahmedabad, Gujarat',
        description: 'Address',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], PartyNameDto.prototype, "address", void 0);


/***/ }),
/* 205 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RateDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class RateDto {
}
exports.RateDto = RateDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 285.75,
        description: 'Item rate',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], RateDto.prototype, "itemRate", void 0);


/***/ }),
/* 206 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SubGradeDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class SubGradeDto {
}
exports.SubGradeDto = SubGradeDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2',
        description: 'Sub grade code',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], SubGradeDto.prototype, "subGradeCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'SG02',
        description: 'Sub grade name',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], SubGradeDto.prototype, "subGradeName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2',
        description: 'Rate difference',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], SubGradeDto.prototype, "rateDifference", void 0);


/***/ }),
/* 207 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateOrderResDto = void 0;
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
class CreateOrderResDto {
}
exports.CreateOrderResDto = CreateOrderResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 'CMPM0001_D00013/2',
        description: 'Unique identifier for the order',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 'CMPM0001',
        description: 'Manufacturer code associated with the order',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 'D00013',
        description: 'Dealer code placing the order',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "dealerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 101,
        description: 'Identifier for the billing party',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "billingPartyId", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 'D00013/2',
        description: 'Order number assigned by the system',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "orderNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: '2026-03-10',
        description: 'Date when the order was placed',
    }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], CreateOrderResDto.prototype, "orderDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 'IT013',
        description: 'Code representing the ordered item',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "itemCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 'LOT-00013',
        description: 'Lot number of the ordered item',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "lotNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 'GCMP13',
        description: 'Grade of the item',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "itemGrade", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 101,
        description: 'Sub-grade code of the item',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "subGradeCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 50,
        description: 'Number of pieces per box',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "boxPieces", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 1200.5,
        description: 'Total quantity ordered',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "itemQuantity", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 10,
        description: 'Number of cops pieces',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "copsPieces", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 250.75,
        description: 'Rate per item',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "itemRate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 300.0,
        description: 'Maximum retail price of the item',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "mrpRate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 300900.0,
        description: 'Total amount calculated for the item',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "itemAmount", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: '2026-03-10T10:30:00.000Z',
        description: 'Timestamp when the order entry was created',
    }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], CreateOrderResDto.prototype, "entryDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 'P',
        description: 'Current status of the order (P = Pending, A = Approved)',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "orderStatus", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: '2026-03-11T10:30:00.000Z',
        description: 'Date when the order was approved',
    }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], CreateOrderResDto.prototype, "approvalDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 'Urgent delivery required',
        description: 'Remarks or notes related to the order',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "orderRemark", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 2,
        description: 'Sequential order number for the dealer',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "orderNumber1", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 'GRP001',
        description: 'Party group code associated with the order',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "groupCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 'P00013',
        description: 'Party code associated with the order',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "partyCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 'REF-2026-01',
        description: 'Reference number linked to the order',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "orderRefNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 'A',
        description: 'Approval status (A = Approved, R = Rejected)',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "approvalStatus", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 'Admin User',
        description: 'Name of the person who approved the order',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "approvedByName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: 1200.5,
        description: 'Approved quantity for the order',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "approvedQuantity", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 5.5,
        description: 'Age percentage applied to the order',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "agePercentage", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 'Striped',
        description: 'Design of the item',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "itemDesign", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 'Blue',
        description: 'Color of the item',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "itemColor", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 'Dark Blue',
        description: 'Shade name of the item',
    }),
    __metadata("design:type", String)
], CreateOrderResDto.prototype, "shadeName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 8,
        description: 'Number of beam ends',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "beamEnds", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 45.5,
        description: 'Beam width measurement',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "beamWidth", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        example: 120.0,
        description: 'Beam length measurement',
    }),
    __metadata("design:type", Number)
], CreateOrderResDto.prototype, "beamLength", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: '2026-03-10T10:30:00.000Z',
        description: 'Timestamp when the order record was created',
    }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], CreateOrderResDto.prototype, "createdAt", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        example: '2026-03-10T10:30:00.000Z',
        description: 'Timestamp when the order record was last updated',
    }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], CreateOrderResDto.prototype, "updatedAt", void 0);


/***/ }),
/* 208 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.EditOrderDataResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const get_order_dropdown_billingParty_res_dto_1 = __webpack_require__(199);
const get_order_dropdown_grade_res_dto_1 = __webpack_require__(200);
const get_order_dropdown_itemName_res_dto_1 = __webpack_require__(201);
const get_order_dropdown_partyGroup_res_dto_1 = __webpack_require__(203);
const get_order_dropdown_partyName_res_dto_1 = __webpack_require__(204);
const get_order_dropdown_subGrade_res_dto_1 = __webpack_require__(206);
const get_order_dropdown_lotNo_res_dto_1 = __webpack_require__(202);
const enum_1 = __webpack_require__(15);
class EditOrderDataResDto {
}
exports.EditOrderDataResDto = EditOrderDataResDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: get_order_dropdown_billingParty_res_dto_1.BillingPartyDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Object)
], EditOrderDataResDto.prototype, "billingParty", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: get_order_dropdown_partyGroup_res_dto_1.PartyGroupDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Object)
], EditOrderDataResDto.prototype, "partyGroup", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: get_order_dropdown_partyName_res_dto_1.PartyNameDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Object)
], EditOrderDataResDto.prototype, "partyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: get_order_dropdown_itemName_res_dto_1.ItemNameDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Object)
], EditOrderDataResDto.prototype, "itemName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: get_order_dropdown_grade_res_dto_1.GradeDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Object)
], EditOrderDataResDto.prototype, "grade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: get_order_dropdown_subGrade_res_dto_1.SubGradeDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Object)
], EditOrderDataResDto.prototype, "subGrade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: get_order_dropdown_lotNo_res_dto_1.LotNoDTO }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Object)
], EditOrderDataResDto.prototype, "lotNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'CMPM0001_D00001/1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], EditOrderDataResDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'MNF01' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], EditOrderDataResDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'DLR001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], EditOrderDataResDto.prototype, "dealerCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'ORD12345' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], EditOrderDataResDto.prototype, "orderNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-03-10' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_h = typeof Date !== "undefined" && Date) === "function" ? _h : Object)
], EditOrderDataResDto.prototype, "orderDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 25 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], EditOrderDataResDto.prototype, "boxPieces", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 150.75 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], EditOrderDataResDto.prototype, "itemQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 300 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], EditOrderDataResDto.prototype, "copsPieces", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 250.5 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], EditOrderDataResDto.prototype, "itemRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 300 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], EditOrderDataResDto.prototype, "mrpRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 37612.5 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], EditOrderDataResDto.prototype, "itemAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-03-10T10:15:00Z' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_j = typeof Date !== "undefined" && Date) === "function" ? _j : Object)
], EditOrderDataResDto.prototype, "entryDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: enum_1.DealerOrderStatusEnum,
        example: enum_1.DealerOrderStatusEnum.APPROVED,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], EditOrderDataResDto.prototype, "orderStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-03-11T12:00:00Z', nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_k = typeof Date !== "undefined" && Date) === "function" ? _k : Object)
], EditOrderDataResDto.prototype, "approvalDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Urgent delivery required' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], EditOrderDataResDto.prototype, "orderRemark", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1001 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], EditOrderDataResDto.prototype, "orderNumber1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'REF2026-001', nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], EditOrderDataResDto.prototype, "orderRefNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: enum_1.DealerOrderStatusEnum,
        example: enum_1.DealerOrderStatusEnum.APPROVED,
        nullable: true,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], EditOrderDataResDto.prototype, "approvalStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Admin User', nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], EditOrderDataResDto.prototype, "approvedByName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 150.75 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], EditOrderDataResDto.prototype, "approvedQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5.5, nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], EditOrderDataResDto.prototype, "agePercentage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Striped', nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], EditOrderDataResDto.prototype, "itemDesign", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Blue', nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], EditOrderDataResDto.prototype, "itemColor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Dark Blue', nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], EditOrderDataResDto.prototype, "shadeName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 500, nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], EditOrderDataResDto.prototype, "beamEnds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 48.5, nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], EditOrderDataResDto.prototype, "beamWidth", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 120.75, nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], EditOrderDataResDto.prototype, "beamLength", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-03-10T10:00:00Z' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_l = typeof Date !== "undefined" && Date) === "function" ? _l : Object)
], EditOrderDataResDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-03-10T11:00:00Z' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_m = typeof Date !== "undefined" && Date) === "function" ? _m : Object)
], EditOrderDataResDto.prototype, "updatedAt", void 0);


/***/ }),
/* 209 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OrderConfigResDto = exports.OrderConfigFieldDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const order_config_interface_1 = __webpack_require__(34);
const class_validator_1 = __webpack_require__(129);
class OrderConfigFieldDto {
    constructor() {
        this.isActive = true;
    }
}
exports.OrderConfigFieldDto = OrderConfigFieldDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], OrderConfigFieldDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ default: true }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Boolean)
], OrderConfigFieldDto.prototype, "isActive", void 0);
class OrderConfigResDto {
}
exports.OrderConfigResDto = OrderConfigResDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderConfigResDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_a = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _a : Object)
], OrderConfigResDto.prototype, "company", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_b = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _b : Object)
], OrderConfigResDto.prototype, "orderRefNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_c = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _c : Object)
], OrderConfigResDto.prototype, "partyGroup", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_d = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _d : Object)
], OrderConfigResDto.prototype, "party", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_e = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _e : Object)
], OrderConfigResDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_f = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _f : Object)
], OrderConfigResDto.prototype, "itemName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_g = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _g : Object)
], OrderConfigResDto.prototype, "lotNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_h = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _h : Object)
], OrderConfigResDto.prototype, "grade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_j = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _j : Object)
], OrderConfigResDto.prototype, "subGrade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_k = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _k : Object)
], OrderConfigResDto.prototype, "pieceBox", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_l = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _l : Object)
], OrderConfigResDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_m = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _m : Object)
], OrderConfigResDto.prototype, "copsCheese", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_o = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _o : Object)
], OrderConfigResDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_p = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _p : Object)
], OrderConfigResDto.prototype, "remark", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_q = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _q : Object)
], OrderConfigResDto.prototype, "design", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_r = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _r : Object)
], OrderConfigResDto.prototype, "colour", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_s = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _s : Object)
], OrderConfigResDto.prototype, "shade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_t = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _t : Object)
], OrderConfigResDto.prototype, "ends", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_u = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _u : Object)
], OrderConfigResDto.prototype, "width", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: OrderConfigFieldDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_v = typeof order_config_interface_1.OrderConfigField !== "undefined" && order_config_interface_1.OrderConfigField) === "function" ? _v : Object)
], OrderConfigResDto.prototype, "length", void 0);


/***/ }),
/* 210 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.updateOrderResDto = void 0;
const swagger_1 = __webpack_require__(127);
const create_order_res_dto_1 = __webpack_require__(207);
class updateOrderResDto extends (0, swagger_1.PartialType)(create_order_res_dto_1.CreateOrderResDto) {
}
exports.updateOrderResDto = updateOrderResDto;


/***/ }),
/* 211 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(212), exports);
__exportStar(__webpack_require__(213), exports);
__exportStar(__webpack_require__(215), exports);
__exportStar(__webpack_require__(216), exports);
__exportStar(__webpack_require__(217), exports);
__exportStar(__webpack_require__(214), exports);
__exportStar(__webpack_require__(218), exports);
__exportStar(__webpack_require__(219), exports);


/***/ }),
/* 212 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetOrderListReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class GetOrderListReqDto {
    constructor() {
        this.page = 1;
        this.limit = 10;
    }
}
exports.GetOrderListReqDto = GetOrderListReqDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Manufacturer Code', example: 'CMPM0001' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], GetOrderListReqDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Search for order number or billing party name',
        example: 'D00001/1',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetOrderListReqDto.prototype, "search", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: enum_1.DealerOrderStatusEnum,
        description: 'Order status',
        example: enum_1.DealerOrderStatusEnum.PENDING,
    }),
    (0, class_validator_1.IsEnum)(enum_1.DealerOrderStatusEnum),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", typeof (_a = typeof enum_1.DealerOrderStatusEnum !== "undefined" && enum_1.DealerOrderStatusEnum) === "function" ? _a : Object)
], GetOrderListReqDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Page number', example: 1, default: 1 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(1),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], GetOrderListReqDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Number of records per page',
        example: 10,
        default: 10,
    }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(1),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], GetOrderListReqDto.prototype, "limit", void 0);


/***/ }),
/* 213 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetDropDownPartyNameDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
const get_order_manufacturer_code_dto_1 = __webpack_require__(214);
class GetDropDownPartyNameDto extends get_order_manufacturer_code_dto_1.ManufacturerCodeDto {
}
exports.GetDropDownPartyNameDto = GetDropDownPartyNameDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Party Group Code', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], GetDropDownPartyNameDto.prototype, "partyGroupCode", void 0);


/***/ }),
/* 214 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ManufacturerCodeDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
class ManufacturerCodeDto {
}
exports.ManufacturerCodeDto = ManufacturerCodeDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Manufacturer Code',
        example: 'CMPM0001',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], ManufacturerCodeDto.prototype, "manufacturerCode", void 0);


/***/ }),
/* 215 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetDropDownLotNoDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
const get_order_manufacturer_code_dto_1 = __webpack_require__(214);
class GetDropDownLotNoDto extends get_order_manufacturer_code_dto_1.ManufacturerCodeDto {
}
exports.GetDropDownLotNoDto = GetDropDownLotNoDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item Code', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], GetDropDownLotNoDto.prototype, "itemCode", void 0);


/***/ }),
/* 216 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetDropDownRateDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
const get_order_manufacturer_code_dto_1 = __webpack_require__(214);
class GetDropDownRateDto extends get_order_manufacturer_code_dto_1.ManufacturerCodeDto {
}
exports.GetDropDownRateDto = GetDropDownRateDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item Code', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], GetDropDownRateDto.prototype, "itemCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Grade Name', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], GetDropDownRateDto.prototype, "gradeName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sub Grade Code', type: Number }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], GetDropDownRateDto.prototype, "subGradeCode", void 0);


/***/ }),
/* 217 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetDropDownSubGradeDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_validator_1 = __webpack_require__(129);
const get_order_manufacturer_code_dto_1 = __webpack_require__(214);
class GetDropDownSubGradeDto extends get_order_manufacturer_code_dto_1.ManufacturerCodeDto {
}
exports.GetDropDownSubGradeDto = GetDropDownSubGradeDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Grade Code', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], GetDropDownSubGradeDto.prototype, "gradeCode", void 0);


/***/ }),
/* 218 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateOrderDto = void 0;
const class_validator_1 = __webpack_require__(129);
const class_transformer_1 = __webpack_require__(128);
const swagger_1 = __webpack_require__(127);
class CreateOrderDto {
}
exports.CreateOrderDto = CreateOrderDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Manufacturer Code',
        example: 'CMPM0001',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Billing Party ID',
        example: 101,
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateOrderDto.prototype, "billingPartyId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Item Code',
        example: 'IT001',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "itemCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Sub Grade Code',
        example: 1,
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateOrderDto.prototype, "subGradeCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of box pieces',
        example: 10,
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CreateOrderDto.prototype, "boxPieces", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Item Quantity',
        example: 120.5,
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateOrderDto.prototype, "itemQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Cops Pieces',
        example: 20,
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateOrderDto.prototype, "copsPieces", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Item Rate',
        example: 150.75,
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateOrderDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Order Remark',
        example: 'Urgent delivery required',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "orderRemark", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Lot number of the item',
        example: 'LOT-00013',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "lotNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Grade code of the item',
        example: 'GCMP13',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "itemGrade", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Order Reference Number',
        example: 'REF-1001',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "orderRefNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Party Group Code',
        example: 'GRP001',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "groupCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Party Code',
        example: 'PRT001',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "partyCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Age Percentage',
        example: 5.5,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateOrderDto.prototype, "agePercentage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Item Design',
        example: 'Striped',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "itemDesign", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Item Color',
        example: 'Blue',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "itemColor", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Shade Name',
        example: 'Dark Blue',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "shadeName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Beam Ends',
        example: 8,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateOrderDto.prototype, "beamEnds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Beam Width',
        example: 45.5,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateOrderDto.prototype, "beamWidth", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Beam Length',
        example: 120.0,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateOrderDto.prototype, "beamLength", void 0);


/***/ }),
/* 219 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.updateOrderDto = void 0;
const swagger_1 = __webpack_require__(127);
const create_order_req_dto_1 = __webpack_require__(218);
class updateOrderDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_order_req_dto_1.CreateOrderDto, ['manufacturerCode'])) {
}
exports.updateOrderDto = updateOrderDto;


/***/ }),
/* 220 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SyncThirdPartyModule = void 0;
const common_1 = __webpack_require__(3);
const sync_third_party_service_1 = __webpack_require__(221);
let SyncThirdPartyModule = class SyncThirdPartyModule {
};
exports.SyncThirdPartyModule = SyncThirdPartyModule;
exports.SyncThirdPartyModule = SyncThirdPartyModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [sync_third_party_service_1.SyncThirdPartyService],
        exports: [sync_third_party_service_1.SyncThirdPartyService],
    })
], SyncThirdPartyModule);


/***/ }),
/* 221 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var SyncThirdPartyService_1;
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SyncThirdPartyService = void 0;
const common_1 = __webpack_require__(3);
const repository_1 = __webpack_require__(70);
let SyncThirdPartyService = SyncThirdPartyService_1 = class SyncThirdPartyService {
    constructor(syncStatusRepository) {
        this.syncStatusRepository = syncStatusRepository;
        this.logger = new common_1.Logger(SyncThirdPartyService_1.name);
    }
    async thirdPartySyncStatus(manufacturerCode, tableName, status, remarks) {
        try {
            await this.syncStatusRepository.save({
                manufacturerCode,
                tableName,
                lastSyncAt: new Date(),
                status,
                remarks,
            });
        }
        catch (error) {
            this.logger.error(`Error saving sync status for table ${tableName}:`, error.stack);
        }
    }
};
exports.SyncThirdPartyService = SyncThirdPartyService;
exports.SyncThirdPartyService = SyncThirdPartyService = SyncThirdPartyService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof repository_1.SyncStatusRepository !== "undefined" && repository_1.SyncStatusRepository) === "function" ? _a : Object])
], SyncThirdPartyService);


/***/ }),
/* 222 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DocumentModule = void 0;
const common_1 = __webpack_require__(3);
const document_controller_1 = __webpack_require__(223);
const document_service_1 = __webpack_require__(224);
const aws_s3_module_1 = __webpack_require__(234);
let DocumentModule = class DocumentModule {
};
exports.DocumentModule = DocumentModule;
exports.DocumentModule = DocumentModule = __decorate([
    (0, common_1.Module)({
        imports: [aws_s3_module_1.AwsS3Module],
        controllers: [document_controller_1.DocumentController],
        providers: [document_service_1.DocumentService],
    })
], DocumentModule);


/***/ }),
/* 223 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DocumentController = void 0;
const common_1 = __webpack_require__(3);
const swagger_1 = __webpack_require__(127);
const auth_1 = __webpack_require__(154);
const document_service_1 = __webpack_require__(224);
const interface_1 = __webpack_require__(30);
const res_1 = __webpack_require__(225);
const response_interceptor_1 = __webpack_require__(143);
const req_1 = __webpack_require__(232);
let DocumentController = class DocumentController {
    constructor(documentService) {
        this.documentService = documentService;
    }
    async getDocumentListFilter(req, manufacturerCode) {
        return this.documentService.getDocumentListFilter(req, manufacturerCode);
    }
    async getList(req, manufacturerCode, query) {
        return this.documentService.getDocumentList(req, manufacturerCode, query);
    }
    async getDocumentDownloadUrl(req, manufacturerCode, documentId) {
        return this.documentService.getDocumentDownloadUrl(req, manufacturerCode, documentId);
    }
};
exports.DocumentController = DocumentController;
__decorate([
    (0, common_1.Get)('/filters'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Get filter for document list' }),
    (0, response_interceptor_1.Response)(res_1.GetDocumentFiltersResDto, 'Filter data fetched successfully'),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.GetDocumentFiltersResDto,
        description: 'Filters fetched successfully',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('manufacturerCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _b : Object, String]),
    __metadata("design:returntype", typeof (_c = typeof Promise !== "undefined" && Promise) === "function" ? _c : Object)
], DocumentController.prototype, "getDocumentListFilter", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Get document list with features like search, filter and pagination',
    }),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.GetDocumentListResDto,
        description: 'Document list fetched successfully',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('manufacturerCode')),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _d : Object, String, typeof (_e = typeof req_1.GetDocumentListReqDto !== "undefined" && req_1.GetDocumentListReqDto) === "function" ? _e : Object]),
    __metadata("design:returntype", typeof (_f = typeof Promise !== "undefined" && Promise) === "function" ? _f : Object)
], DocumentController.prototype, "getList", null);
__decorate([
    (0, common_1.Get)('/:documentId/download-url'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Generate pre-signed download URL for document' }),
    (0, swagger_1.ApiParam)({
        name: 'documentId',
        description: 'Document ID to generate the pre-signed URL for',
        example: 'CMPM0001_C001_01_T0000000000001',
        type: String,
    }),
    (0, response_interceptor_1.Response)(res_1.GetDocumentDownloadUrlResDto, 'Document download URL generated successfully'),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.GetDocumentDownloadUrlResDto,
        description: 'Document download URL generated successfully',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('manufacturerCode')),
    __param(2, (0, common_1.Param)('documentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_g = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _g : Object, String, String]),
    __metadata("design:returntype", typeof (_h = typeof Promise !== "undefined" && Promise) === "function" ? _h : Object)
], DocumentController.prototype, "getDocumentDownloadUrl", null);
exports.DocumentController = DocumentController = __decorate([
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiTags)('Document'),
    (0, swagger_1.ApiParam)({
        name: 'manufacturerCode',
        description: 'Manufacturer code of the dealer',
        example: 'CMPM0001',
        type: String,
    }),
    (0, common_1.Controller)('/:manufacturerCode/document'),
    __metadata("design:paramtypes", [typeof (_a = typeof document_service_1.DocumentService !== "undefined" && document_service_1.DocumentService) === "function" ? _a : Object])
], DocumentController);


/***/ }),
/* 224 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DocumentService = void 0;
const common_1 = __webpack_require__(3);
const repository_1 = __webpack_require__(70);
const res_1 = __webpack_require__(225);
const enum_1 = __webpack_require__(15);
const class_transformer_1 = __webpack_require__(128);
const aws_s3_service_1 = __webpack_require__(229);
let DocumentService = class DocumentService {
    constructor(dealerRepository, manufacturerRepository, documentRepository, awsS3Service) {
        this.dealerRepository = dealerRepository;
        this.manufacturerRepository = manufacturerRepository;
        this.documentRepository = documentRepository;
        this.awsS3Service = awsS3Service;
    }
    parseDDMMYYYY(dateStr, isEnd) {
        const [day, month, year] = dateStr.trim().split('-');
        const iso = `${year}-${month}-${day}T${isEnd ? '23:59:59' : '00:00:00'}`;
        const date = new Date(iso);
        if (isNaN(date.getTime())) {
            throw new common_1.BadRequestException(`Invalid date value: ${dateStr}`);
        }
        return date;
    }
    async validateManufacturer(manufacturerCode) {
        const manufacturer = await this.manufacturerRepository.findOne({
            where: { manufacturerCode },
        });
        if (!manufacturer) {
            throw new common_1.BadRequestException(`Invalid manufacturer code: ${manufacturerCode}`);
        }
        return manufacturer;
    }
    async validateDealer(dealerCode, manufacturerCode) {
        const dealer = await this.dealerRepository.findOne({
            where: { dealerCode },
        });
        if (!dealer || !dealer.manufacturerCodes?.includes(manufacturerCode)) {
            throw new common_1.BadRequestException(`Invalid manufacturer code for this dealer: ${manufacturerCode}`);
        }
        return dealer;
    }
    async getDocumentListFilter(req, manufacturerCode) {
        try {
            await this.validateManufacturer(manufacturerCode);
            await this.validateDealer(String(req.user.id), manufacturerCode);
            const billingPartyData = await this.documentRepository
                .createQueryBuilder('doc')
                .where('doc.manufacturerCode = :manufacturerCode', {
                manufacturerCode,
            })
                .groupBy('doc.ledgerName')
                .select(['doc.ledgerName AS `key`', 'doc.ledgerName AS `value`'])
                .getRawMany();
            const documentTypeData = Object.entries(enum_1.DocumentTypeEnum).map(([key, value]) => ({
                key: key
                    .split('_')
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                    .join(' '),
                value: value,
            }));
            return {
                documentTypeData,
                billingPartyData,
            };
        }
        catch (error) {
            common_1.Logger.error(error.message, error, 'DocumentService');
            throw error;
        }
    }
    async getDocumentList(req, manufacturerCd, query) {
        try {
            const { page = 1, limit = 10, startDate, endDate, search, billingParty, documentType, } = query;
            const { manufacturerCode } = await this.validateManufacturer(manufacturerCd);
            const dealerCode = req.user.id;
            await this.validateDealer(String(dealerCode), manufacturerCode);
            const qb = this.documentRepository.createQueryBuilder('doc');
            qb.where('doc.manufacturerCode = :manufacturerCode', {
                manufacturerCode,
            }).andWhere('doc.dealerCode = :dealerCode', {
                dealerCode,
            });
            if (startDate && endDate) {
                qb.andWhere('doc.billDate BETWEEN :startDate AND :endDate', {
                    startDate: this.parseDDMMYYYY(startDate, false),
                    endDate: this.parseDDMMYYYY(endDate, true),
                });
            }
            else if (startDate) {
                qb.andWhere('doc.billDate >= :startDate', {
                    startDate: this.parseDDMMYYYY(startDate, false),
                });
            }
            else if (endDate) {
                qb.andWhere('doc.billDate <= :endDate', {
                    endDate: this.parseDDMMYYYY(endDate, true),
                });
            }
            if (documentType) {
                qb.andWhere('doc.documentType = :documentType', {
                    documentType,
                });
            }
            if (billingParty?.trim()) {
                qb.andWhere('LOWER(doc.ledgerName) = LOWER(:billingParty)', {
                    billingParty: billingParty.trim(),
                });
            }
            if (search?.trim()) {
                qb.andWhere(`(
            LOWER(doc.billNumber) LIKE LOWER(:search)
            OR LOWER(doc.ledgerName) LIKE LOWER(:search)
            OR LOWER(doc.documentType) LIKE LOWER(:search)
            OR LOWER(doc.documentName) LIKE LOWER(:search)
            OR CAST(doc.billNetAmount AS CHAR) LIKE :search
            OR DATE_FORMAT(doc.billDate, '%d-%m-%Y') LIKE :search
          )`, {
                    search: `%${search.trim()}%`,
                });
            }
            qb.select([
                'doc.id AS id',
                'doc.billNumber AS documentNumber',
                'doc.billDate AS date',
                'doc.ledgerName AS billingPartyName',
                'doc.documentType AS type',
                'doc.billNetAmount AS amount',
                'doc.documentName AS document',
            ]);
            const total = await qb.getCount();
            qb.offset((Number(page) - 1) * Number(limit)).limit(Number(limit));
            const data = await qb.getRawMany();
            return {
                isError: false,
                message: 'Document list fetched successfully',
                data: (0, class_transformer_1.plainToInstance)(res_1.DocumentDataDto, data, {
                    excludeExtraneousValues: true,
                }),
                meta: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    totalPages: Math.ceil(total / Number(limit)),
                },
            };
        }
        catch (error) {
            common_1.Logger.error(error.message, error, 'DocumentService');
            throw error;
        }
    }
    buildS3Key(manufacturerCode, documentName) {
        return this.awsS3Service.buildObjectKey(manufacturerCode, documentName);
    }
    async getDocumentDownloadUrl(req, manufacturerCode, documentId) {
        try {
            const { manufacturerCode: validatedManufacturerCode } = await this.validateManufacturer(manufacturerCode);
            const dealerCode = String(req.user.id);
            await this.validateDealer(dealerCode, validatedManufacturerCode);
            const document = await this.documentRepository.findOne({
                where: {
                    id: documentId,
                    manufacturerCode: validatedManufacturerCode,
                    dealerCode,
                },
            });
            if (!document) {
                throw new common_1.BadRequestException(`Invalid document ID: ${documentId}`);
            }
            if (!document.documentName) {
                throw new common_1.BadRequestException('Document file name is not available in system');
            }
            const objectKey = this.buildS3Key(validatedManufacturerCode, document.documentName);
            try {
                await this.awsS3Service.headObject({ Key: objectKey });
            }
            catch (error) {
                const awsError = error;
                if (awsError?.$metadata?.httpStatusCode === 404 ||
                    awsError?.name === 'NotFound' ||
                    awsError?.code === 'NotFound' ||
                    awsError?.Code === 'NotFound') {
                    throw new common_1.BadRequestException('Document file not found in S3');
                }
                common_1.Logger.error(awsError.message ?? awsError, awsError, 'DocumentService');
                throw new common_1.BadRequestException('Unable to verify document file in S3');
            }
            const downloadUrl = await this.awsS3Service.getSignedGetObjectUrl({
                Key: objectKey,
                ResponseContentDisposition: `attachment; filename="${document?.documentName?.replace(/"/g, '')}"`,
            });
            return { downloadUrl };
        }
        catch (error) {
            common_1.Logger.error(error.message, error, 'DocumentService');
            throw error;
        }
    }
};
exports.DocumentService = DocumentService;
exports.DocumentService = DocumentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof repository_1.DealerRepository !== "undefined" && repository_1.DealerRepository) === "function" ? _a : Object, typeof (_b = typeof repository_1.ManufacturerRepository !== "undefined" && repository_1.ManufacturerRepository) === "function" ? _b : Object, typeof (_c = typeof repository_1.DocumentRepository !== "undefined" && repository_1.DocumentRepository) === "function" ? _c : Object, typeof (_d = typeof aws_s3_service_1.AwsS3Service !== "undefined" && aws_s3_service_1.AwsS3Service) === "function" ? _d : Object])
], DocumentService);


/***/ }),
/* 225 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(226), exports);
__exportStar(__webpack_require__(227), exports);
__exportStar(__webpack_require__(228), exports);


/***/ }),
/* 226 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetDocumentFiltersResDto = exports.GetBillingParty = exports.GetDocumentType = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const enum_1 = __webpack_require__(15);
class GetDocumentType {
}
exports.GetDocumentType = GetDocumentType;
__decorate([
    (0, swagger_1.ApiProperty)({ example: enum_1.DocumentTypeEnum.SALES_INVOICE }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GetDocumentType.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Sales Invoice' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GetDocumentType.prototype, "value", void 0);
class GetBillingParty {
}
exports.GetBillingParty = GetBillingParty;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Rajesh Traders' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GetBillingParty.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Rajesh Traders' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GetBillingParty.prototype, "value", void 0);
class GetDocumentFiltersResDto {
}
exports.GetDocumentFiltersResDto = GetDocumentFiltersResDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [GetDocumentType] }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Array)
], GetDocumentFiltersResDto.prototype, "documentTypeData", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [GetBillingParty] }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Array)
], GetDocumentFiltersResDto.prototype, "billingPartyData", void 0);


/***/ }),
/* 227 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetDocumentListResDto = exports.DocumentDataDto = void 0;
const swagger_1 = __webpack_require__(127);
const dto_1 = __webpack_require__(145);
const enum_1 = __webpack_require__(15);
const class_transformer_1 = __webpack_require__(128);
class DocumentDataDto {
}
exports.DocumentDataDto = DocumentDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'CMPM0001_C001_01_T0000000000001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DocumentDataDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'DOC-1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DocumentDataDto.prototype, "documentNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-03-03T10:15:30.000Z', nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], DocumentDataDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Rajesh Sharma Traders', nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DocumentDataDto.prototype, "billingPartyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 15000.5, nullable: true }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DocumentDataDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: enum_1.DocumentTypeEnum.SALES_INVOICE,
        enum: enum_1.DocumentTypeEnum,
        nullable: true,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_b = typeof enum_1.DocumentTypeEnum !== "undefined" && enum_1.DocumentTypeEnum) === "function" ? _b : Object)
], DocumentDataDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Tax Invoice', nullable: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DocumentDataDto.prototype, "document", void 0);
class GetDocumentListResDto {
}
exports.GetDocumentListResDto = GetDocumentListResDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: Boolean, example: false }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Boolean)
], GetDocumentListResDto.prototype, "isError", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, example: 'Document list fetched successfully' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GetDocumentListResDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [DocumentDataDto] }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Array)
], GetDocumentListResDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: dto_1.MetaDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_c = typeof dto_1.MetaDto !== "undefined" && dto_1.MetaDto) === "function" ? _c : Object)
], GetDocumentListResDto.prototype, "meta", void 0);


/***/ }),
/* 228 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetDocumentDownloadUrlResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class GetDocumentDownloadUrlResDto {
}
exports.GetDocumentDownloadUrlResDto = GetDocumentDownloadUrlResDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'https://example-bucket.s3.eu-north-1.amazonaws.com/CMPM0001/document.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&...',
        description: 'Pre-signed S3 URL to download the requested document',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GetDocumentDownloadUrlResDto.prototype, "downloadUrl", void 0);


/***/ }),
/* 229 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AwsS3Service = void 0;
const common_1 = __webpack_require__(3);
const config_1 = __webpack_require__(9);
const client_s3_1 = __webpack_require__(230);
const s3_request_presigner_1 = __webpack_require__(231);
let AwsS3Service = class AwsS3Service {
    constructor(configService) {
        this.configService = configService;
        this.bucketName =
            this.configService.getOrThrow('aws.s3.bucketName');
        this.keyPrefix = this.configService.getOrThrow('aws.s3.keyPrefix');
        this.downloadUrlTtlSeconds = this.configService.getOrThrow('aws.s3.downloadUrlTtlSeconds');
        this.s3Client = new client_s3_1.S3Client({
            region: this.configService.getOrThrow('aws.s3.region'),
            credentials: {
                accessKeyId: this.configService.getOrThrow('aws.s3.accessKeyId'),
                secretAccessKey: this.configService.getOrThrow('aws.s3.secretAccessKey'),
            },
        });
    }
    getBucketName() {
        return this.bucketName;
    }
    buildObjectKey(namespace, relativePath) {
        const normalizedPath = relativePath.replace(/^\/+/, '');
        return [this.keyPrefix, namespace, normalizedPath]
            .filter(Boolean)
            .join('/');
    }
    async putObject(input) {
        await this.s3Client.send(new client_s3_1.PutObjectCommand({
            Bucket: this.bucketName,
            ...input,
        }));
    }
    async headObject(input) {
        await this.s3Client.send(new client_s3_1.HeadObjectCommand({
            Bucket: this.bucketName,
            ...input,
        }));
    }
    async getSignedGetObjectUrl(input, expiresIn) {
        return await (0, s3_request_presigner_1.getSignedUrl)(this.s3Client, new client_s3_1.GetObjectCommand({
            Bucket: this.bucketName,
            ...input,
        }), { expiresIn: expiresIn ?? this.downloadUrlTtlSeconds });
    }
};
exports.AwsS3Service = AwsS3Service;
exports.AwsS3Service = AwsS3Service = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], AwsS3Service);


/***/ }),
/* 230 */
/***/ ((module) => {

module.exports = require("@aws-sdk/client-s3");

/***/ }),
/* 231 */
/***/ ((module) => {

module.exports = require("@aws-sdk/s3-request-presigner");

/***/ }),
/* 232 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(233), exports);


/***/ }),
/* 233 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetDocumentListReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class GetDocumentListReqDto {
    constructor() {
        this.page = 1;
        this.limit = 10;
    }
}
exports.GetDocumentListReqDto = GetDocumentListReqDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Search for Document Number, Billing Party Name, Document Type, Document Name, Amount',
        example: 'DOC-1',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetDocumentListReqDto.prototype, "search", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: enum_1.DocumentTypeEnum,
        description: 'Document Type',
        example: enum_1.DocumentTypeEnum.SALES_INVOICE,
    }),
    (0, class_validator_1.IsEnum)(enum_1.DocumentTypeEnum),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", typeof (_a = typeof enum_1.DocumentTypeEnum !== "undefined" && enum_1.DocumentTypeEnum) === "function" ? _a : Object)
], GetDocumentListReqDto.prototype, "documentType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Billing Party Name',
        example: 'Billing Party',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetDocumentListReqDto.prototype, "billingParty", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Start Date (DD-MM-YYYY)',
        example: '01-03-2026',
        type: String,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d{2}-\d{2}-\d{4}$/, {
        message: 'startDate must be in DD-MM-YYYY format',
    }),
    __metadata("design:type", String)
], GetDocumentListReqDto.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'End Date (DD-MM-YYYY)',
        example: '10-03-2026',
        type: String,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d{2}-\d{2}-\d{4}$/, {
        message: 'endDate must be in DD-MM-YYYY format',
    }),
    __metadata("design:type", String)
], GetDocumentListReqDto.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Page number', example: 1, default: 1 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(1),
    (0, class_transformer_1.Transform)(({ value }) => (value !== undefined ? Number(value) : value)),
    __metadata("design:type", Number)
], GetDocumentListReqDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Number of records per page',
        example: 10,
        default: 10,
    }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(1),
    (0, class_transformer_1.Transform)(({ value }) => (value !== undefined ? Number(value) : value)),
    __metadata("design:type", Number)
], GetDocumentListReqDto.prototype, "limit", void 0);


/***/ }),
/* 234 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AwsS3Module = void 0;
const common_1 = __webpack_require__(3);
const aws_s3_service_1 = __webpack_require__(229);
let AwsS3Module = class AwsS3Module {
};
exports.AwsS3Module = AwsS3Module;
exports.AwsS3Module = AwsS3Module = __decorate([
    (0, common_1.Module)({
        providers: [aws_s3_service_1.AwsS3Service],
        exports: [aws_s3_service_1.AwsS3Service],
    })
], AwsS3Module);


/***/ }),
/* 235 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeliveryOrdersModule = void 0;
const common_1 = __webpack_require__(3);
const delivery_orders_service_1 = __webpack_require__(236);
const delivery_orders_controller_1 = __webpack_require__(245);
let DeliveryOrdersModule = class DeliveryOrdersModule {
};
exports.DeliveryOrdersModule = DeliveryOrdersModule;
exports.DeliveryOrdersModule = DeliveryOrdersModule = __decorate([
    (0, common_1.Module)({
        controllers: [delivery_orders_controller_1.DeliveryOrdersController],
        providers: [delivery_orders_service_1.DeliveryOrdersService],
    })
], DeliveryOrdersModule);


/***/ }),
/* 236 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeliveryOrdersService = void 0;
const common_1 = __webpack_require__(3);
const repository_1 = __webpack_require__(70);
const res_1 = __webpack_require__(237);
const logger_1 = __webpack_require__(6);
const enum_1 = __webpack_require__(15);
const whatsapp_service_1 = __webpack_require__(176);
const entities_1 = __webpack_require__(11);
const class_transformer_1 = __webpack_require__(128);
const exceljs_1 = __webpack_require__(162);
let DeliveryOrdersService = class DeliveryOrdersService {
    constructor(orderRepository, deliveryOrderRepository, paymentTermRepository, dealerRepository, manufacturerRepository, whatsappService) {
        this.orderRepository = orderRepository;
        this.deliveryOrderRepository = deliveryOrderRepository;
        this.paymentTermRepository = paymentTermRepository;
        this.dealerRepository = dealerRepository;
        this.manufacturerRepository = manufacturerRepository;
        this.whatsappService = whatsappService;
        this.listSelectedColumn = [
            'deliveryOrder.deliveryOrderNumber AS deliveryOrderNumber',
            'deliveryOrder.orderNumber AS orderNumber',
            'partyGroup.groupName AS partyGroup',
            'party.partyName AS partyName',
            'item.itemName AS itemName',
            'deliveryOrder.lotNumber AS lotNumber',
            'deliveryOrder.saleQuantity AS saleQuantityInKgs',
            'deliveryOrder.quantity AS doQuantityInKgs',
            'deliveryOrder.approvedQuantity AS approvedQuantityInKgs',
            'party.address AS address',
            'party.gstNumber AS gst',
            'paymentTerm.paymentName AS paymentTerms',
            'deliveryOrder.mrpRate AS listPrice',
            'dealerOrder.itemRate AS rate',
            'deliveryOrder.basicRate AS basicRate',
            'deliveryOrder.netRate AS netRate',
            'deliveryOrder.advancedReceived AS advanceReceived',
            'grade.gradeName AS grade',
            'subGrade.subGradeName AS subGrade',
            'deliveryOrder.boxPieces AS boxPieces',
            'deliveryOrder.copsPieces AS copsCheese',
            'deliveryOrder.billDate AS doDateAndTime',
            'deliveryOrder.billRemark AS remark',
            'dealerOrder.orderDate AS orderDate',
            'deliveryOrder.approvalStatus AS status',
        ];
        this.columns = [
            { header: 'SR.NO', key: 'SrNo', width: 10 },
            {
                header: 'DELIVERY ORDER NUMBER',
                key: 'deliveryOrderNumber',
                width: 20,
            },
            { header: 'ORDER NUMBER', key: 'orderNumber', width: 20 },
            { header: 'PARTY GROUP', key: 'partyGroup', width: 20 },
            { header: 'PARTY NAME', key: 'partyName', width: 25 },
            { header: 'ITEM NAME', key: 'itemName', width: 25 },
            { header: 'LOT NUMBER', key: 'lotNumber', width: 15 },
            {
                header: 'APPROVED QUANTITY (KGS)',
                key: 'approvedQuantityInKgs',
                width: 20,
            },
            { header: 'SALE QUANTITY (KGS)', key: 'saleQuantityInKgs', width: 20 },
            { header: 'DO QUANTITY (KGS)', key: 'doQuantityInKgs', width: 20 },
            {
                header: 'BALANCE QUANTITY (KGS)',
                key: 'balanceQuantityInKgs',
                width: 20,
            },
            { header: 'ADDRESS', key: 'address', width: 30 },
            { header: 'PAYMENT TERMS', key: 'paymentTerms', width: 20 },
            { header: 'LIST PRICE', key: 'listPrice', width: 15 },
            { header: 'RATE', key: 'rate', width: 15 },
            { header: 'BASIC RATE', key: 'basicRate', width: 15 },
            { header: 'NET RATE', key: 'netRate', width: 15 },
            { header: 'ADVANCE RECEIVED', key: 'advanceReceived', width: 18 },
            { header: 'GRADE', key: 'grade', width: 12 },
            { header: 'SUB GRADE', key: 'subGrade', width: 12 },
            { header: 'BOX PIECES', key: 'boxPieces', width: 15 },
            { header: 'COPS CHEESE', key: 'copsCheese', width: 15 },
            { header: 'DO DATE & TIME', key: 'doDateAndTime', width: 22 },
            { header: 'REMARK', key: 'remark', width: 25 },
            { header: 'ORDER DATE', key: 'orderDate', width: 18 },
            { header: 'STATUS', key: 'status', width: 15 },
        ];
    }
    getDOListQuery(manufacturerCode, dealerCode) {
        return this.deliveryOrderRepository
            .createQueryBuilder('deliveryOrder')
            .where('deliveryOrder.manufacturerCode = :manufacturerCode AND deliveryOrder.dealerCode = :dealerCode', {
            manufacturerCode,
            dealerCode,
        })
            .leftJoin('deliveryOrder.partyGroup', 'partyGroup', 'deliveryOrder.groupCode = partyGroup.groupCode AND deliveryOrder.manufacturerCode = partyGroup.manufacturerCode')
            .leftJoin('deliveryOrder.party', 'party', 'deliveryOrder.partyCode = party.partyCode AND deliveryOrder.manufacturerCode = party.manufacturerCode')
            .leftJoin('deliveryOrder.item', 'item', 'deliveryOrder.itemCode = item.itemCode AND deliveryOrder.manufacturerCode = item.manufacturerCode')
            .leftJoin(entities_1.DealerOrderEntity, 'dealerOrder', 'deliveryOrder.orderNumber = dealerOrder.orderNumber AND deliveryOrder.manufacturerCode = dealerOrder.manufacturerCode')
            .leftJoin('deliveryOrder.paymentTerm', 'paymentTerm', 'deliveryOrder.paymentCode = paymentTerm.paymentCode AND deliveryOrder.manufacturerCode = paymentTerm.manufacturerCode')
            .leftJoin('deliveryOrder.grade', 'grade', 'deliveryOrder.itemGrade = grade.gradeCode AND deliveryOrder.manufacturerCode = grade.manufacturerCode')
            .leftJoin('deliveryOrder.subGrade', 'subGrade', 'deliveryOrder.subGradeCode = subGrade.subGradeCode AND deliveryOrder.manufacturerCode = subGrade.manufacturerCode');
    }
    async orderNumberDropdown(manufacturerCode, dealerCode) {
        const queryBuilder = this.orderRepository.createQueryBuilder('order');
        const result = await queryBuilder
            .select(['order.orderNumber', 'order.id'])
            .where('order.manufacturerCode = :manufacturerCode AND order.dealerCode = :dealerCode', {
            manufacturerCode,
            dealerCode,
        })
            .getMany();
        return result;
    }
    async orderDetails(manufacturerCode, dealerCode, orderNumber) {
        try {
            const id = `${manufacturerCode}_${dealerCode}/${orderNumber}`;
            const queryBuilder = this.orderRepository.createQueryBuilder('order');
            const baseQuery = () => this.deliveryOrderRepository
                .createQueryBuilder('do')
                .where('do.dealerCode = :dealerCode', { dealerCode })
                .andWhere('do.manufacturerCode = :manufacturerCode', {
                manufacturerCode,
            })
                .andWhere('do.orderNumber = :orderNumber', {
                orderNumber: `${dealerCode}/${orderNumber}`,
            });
            const [raw, saleQuantityResult, doQuantityResult, scheduledQuantityResult,] = await Promise.all([
                queryBuilder
                    .where('order.id = :id', { id })
                    .leftJoinAndSelect('order.billingParty', 'billingParty')
                    .leftJoinAndSelect('order.item', 'item', 'order.manufacturerCode = item.manufacturerCode')
                    .leftJoinAndSelect('order.lot', 'lot', 'order.manufacturerCode = lot.manufacturerCode')
                    .leftJoinAndSelect('order.partyGroup', 'partyGroup', 'order.manufacturerCode = partyGroup.manufacturerCode')
                    .leftJoinAndSelect('order.party', 'party', 'order.manufacturerCode = party.manufacturerCode')
                    .leftJoinAndSelect('item.hsn', 'hsn', 'item.manufacturerCode = hsn.manufacturerCode')
                    .getOne(),
                baseQuery()
                    .select('COALESCE(SUM(do.saleQuantity), 0)', 'total')
                    .andWhere('do.pdsTransaction IS NOT NULL')
                    .getRawOne(),
                baseQuery()
                    .select('COALESCE(SUM(do.quantity), 0)', 'total')
                    .getRawOne(),
                baseQuery()
                    .select('COALESCE(SUM(do.quantity), 0)', 'total')
                    .andWhere('do.pdsTransaction IS NULL')
                    .andWhere('do.approvalStatus != :approvalStatus', {
                    approvalStatus: enum_1.DeliveryOrderStatusEnum.REJECTED,
                })
                    .getRawOne(),
            ]);
            if (!raw) {
                throw new common_1.NotFoundException(`Order not found for the Order Number: ${dealerCode}/${orderNumber}`);
            }
            const saleQuantity = Number(saleQuantityResult?.total || 0);
            const doQuantity = Number(doQuantityResult?.total || 0);
            const scheduledQuantity = Number(scheduledQuantityResult?.total || 0);
            const approvedQuantity = Number(raw?.approvedQuantity || 0);
            const balanceQuantity = approvedQuantity - (scheduledQuantity + saleQuantity);
            const result = {
                ...raw,
                billingParty: {
                    id: raw?.billingParty?.id,
                    partyName: raw?.billingParty?.partyName,
                },
                item: {
                    itemCode: raw?.item?.itemCode,
                    itemName: raw?.item?.itemName,
                },
                gstRate: Number(raw?.item?.hsn?.gstRate),
                lot: {
                    lotNumber: raw?.lot?.lotNumber,
                },
                partyGroup: {
                    groupCode: raw?.partyGroup?.groupCode,
                    groupName: raw?.partyGroup?.groupName,
                },
                party: {
                    partyCode: raw?.party?.partyCode,
                    partyName: raw?.party?.partyName,
                    partyAddress: raw?.party?.address,
                },
                saleQuantity: saleQuantity,
                doQuantity: doQuantity,
                balanceQuantity: balanceQuantity,
            };
            return result;
        }
        catch (error) {
            logger_1.Logger.error(error);
            throw error;
        }
    }
    async createDeliveryOrder(dto, dealerCode, manufacturerCode) {
        try {
            if (dto.orderNumber) {
                const order = await this.orderRepository.findOne({
                    where: {
                        orderNumber: dto.orderNumber,
                        dealerCode,
                        manufacturerCode,
                    },
                });
                if (!order) {
                    throw new common_1.BadRequestException('Invalid order number');
                }
            }
            const lastOrder = await this.deliveryOrderRepository
                .createQueryBuilder('deliveryOrder')
                .where('deliveryOrder.dealerCode = :dealerCode', { dealerCode })
                .orderBy('deliveryOrder.createdAt', 'DESC')
                .getOne();
            const nextSequence = lastOrder ? lastOrder.billNumber1 + 1 : 1;
            const deliveryOrderNumber = `${dealerCode}/${nextSequence}`;
            const payload = {
                ...dto,
                manufacturerCode,
                dealerCode,
                deliveryOrderNumber,
                billNumber1: nextSequence,
                approvalStatus: enum_1.DeliveryOrderStatusEnum.PENDING,
                billDate: new Date(),
            };
            const deliveryOrder = this.deliveryOrderRepository.create(payload);
            const savedOrder = await this.deliveryOrderRepository.save(deliveryOrder);
            const [dealer, manufacturer] = await Promise.all([
                this.dealerRepository.findOne({
                    where: { dealerCode },
                    select: ['dealerName'],
                }),
                this.manufacturerRepository.findOne({
                    where: { manufacturerCode },
                    select: ['whatsappNumber', 'contactPerson', 'manufacturerName'],
                }),
            ]);
            if (manufacturer?.whatsappNumber &&
                manufacturer?.whatsappNumber?.trim()) {
                const d = new Date();
                const formattedOrderDate = [
                    d.getDate().toString().padStart(2, '0'),
                    (d.getMonth() + 1).toString().padStart(2, '0'),
                    d.getFullYear(),
                ].join('-');
                this.whatsappService
                    .sendDeliveryOrderCreated(manufacturer.whatsappNumber, {
                    contactPerson: manufacturer.contactPerson || '',
                    dealerName: dealer?.dealerName || '',
                    orderNumber: savedOrder.orderNumber || '',
                    deliveryOrderNumber: savedOrder.deliveryOrderNumber,
                    deliveryOrderDate: formattedOrderDate,
                    deliveryOrderQuantity: String(savedOrder.quantity ?? ''),
                    manufacturerName: manufacturer.manufacturerName || '',
                })
                    .catch((err) => {
                    logger_1.Logger.error(`Failed delivery order WhatsApp send to Manufacturer(${manufacturerCode}) ${savedOrder.deliveryOrderNumber}: ${err?.response?.data?.error?.message || err.message}`, err?.stack, 'DeliveryOrdersService.createDeliveryOrder');
                });
            }
            return savedOrder;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error.stack, 'DeliveryOrdersService');
            throw error;
        }
    }
    async paymentTermsDropdown(manufacturerCode) {
        try {
            const paymentDoc = await this.paymentTermRepository.find({
                select: ['paymentCode', 'paymentName', 'paymentPercentage'],
                where: {
                    manufacturerCode,
                },
            });
            return paymentDoc;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error.stack, 'DeliveryOrdersService');
            throw error;
        }
    }
    async deliveryOrderList(manufacturerCode, dealerCode, query) {
        try {
            const page = Number(query.page);
            const limit = Number(query.limit);
            const queryBuilder = this.getDOListQuery(manufacturerCode, dealerCode);
            queryBuilder.select(this.listSelectedColumn);
            if (query.search) {
                queryBuilder.andWhere('(LOWER(deliveryOrder.deliveryOrderNumber) LIKE LOWER(:search) OR LOWER(party.partyName) LIKE LOWER(:search))', {
                    search: `%${query.search}%`,
                });
            }
            const total = await queryBuilder.getCount();
            const dataMap = await queryBuilder
                .orderBy('deliveryOrder.createdAt', 'DESC')
                .offset((page - 1) * limit)
                .limit(limit)
                .getRawMany();
            const data = dataMap.map((item) => {
                return {
                    ...item,
                    saleQuantityInKgs: Number(item.saleQuantityInKgs),
                    doQuantityInKgs: Number(item.doQuantityInKgs),
                    balanceQuantityInKgs: Number(item.doQuantityInKgs - item.saleQuantityInKgs),
                    approvedQuantityInKgs: Number(item.approvedQuantityInKgs),
                    listPrice: Number(item.listPrice),
                    rate: Number(item.rate),
                    basicRate: Number(item.basicRate),
                    netRate: Number(item.netRate),
                    advanceReceived: item.advanceReceived === 1,
                    boxPieces: Number(item.boxPieces),
                    copsCheese: Number(item.copsCheese),
                };
            });
            return {
                isError: false,
                message: 'Delivery orders fetched successfully',
                data: (0, class_transformer_1.plainToInstance)(res_1.DeliveryOrderDto, data, {
                    excludeExtraneousValues: true,
                }),
                meta: {
                    total,
                    page,
                    limit,
                    totalPages: Math.ceil(total / limit),
                },
            };
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'DeliveryOrdersService.getDeliveryOrderList');
            throw error;
        }
    }
    async updateDeliveryOrder(manufacturerCode, dealerCode, id, dto) {
        try {
            const deliveryOrderID = `${manufacturerCode}_${dealerCode}/${id}`;
            const deliveryOrder = await this.deliveryOrderRepository.findOne({
                where: {
                    manufacturerCode,
                    dealerCode,
                    id: deliveryOrderID,
                },
            });
            if (!deliveryOrder) {
                throw new common_1.NotFoundException('Delivery order not found');
            }
            Object.assign(deliveryOrder, dto);
            const updatedDeliveryOrder = await this.deliveryOrderRepository.save(deliveryOrder);
            return updatedDeliveryOrder;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'DeliveryOrdersService.updateDeliveryOrder');
            throw error;
        }
    }
    async exportToExcel(manufacturerCode, dealerCode, res) {
        try {
            const queryBuilder = this.getDOListQuery(manufacturerCode, dealerCode);
            queryBuilder.select(this.listSelectedColumn);
            const workbook = new exceljs_1.Workbook();
            const worksheet = workbook.addWorksheet('Delivery Orders List');
            worksheet.columns = this.columns;
            const rawData = await queryBuilder.getRawMany();
            rawData.forEach((item, index) => {
                worksheet.addRow({
                    SrNo: index + 1,
                    ...item,
                    saleQuantityInKgs: Number(item.saleQuantityInKgs),
                    balanceQuantityInKgs: Number(item.doQuantityInKgs - item.saleQuantityInKgs),
                    doQuantityInKgs: Number(item.doQuantityInKgs),
                    approvedQuantityInKgs: item.approvedQuantityInKgs === 0
                        ? 0
                        : Number(item.approvedQuantityInKgs),
                    listPrice: Number(item.listPrice),
                    rate: Number(item.rate),
                    basicRate: Number(item.basicRate),
                    netRate: Number(item.netRate),
                    advanceReceived: item.advanceReceived === 1,
                });
            });
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            const fileName = `Delivery_Orders_${new Date()
                .toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' })
                .replace(' ', 'T')
                .replace(/:/g, '-')}.xlsx`;
            res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
            await workbook.xlsx.write(res);
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'DeliveryOrdersService.exportToExcel');
            throw error;
        }
    }
    async deliveryOrderDetails(manufacturerCode, dealerCode, id) {
        try {
            const deliveryOrderID = `${manufacturerCode}_${dealerCode}/${id}`;
            const queryBuilder = this.deliveryOrderRepository
                .createQueryBuilder('deliveryOrder')
                .where('deliveryOrder.id = :id', { id: deliveryOrderID })
                .leftJoinAndSelect('deliveryOrder.lot', 'lot', 'deliveryOrder.lotNumber = lot.lotNumber AND deliveryOrder.manufacturerCode = lot.manufacturerCode')
                .leftJoinAndSelect('deliveryOrder.party', 'party', 'deliveryOrder.partyCode = party.partyCode AND deliveryOrder.manufacturerCode = party.manufacturerCode')
                .leftJoinAndSelect('deliveryOrder.paymentTerm', 'paymentTerm', 'deliveryOrder.paymentCode = paymentTerm.paymentCode AND deliveryOrder.manufacturerCode = paymentTerm.manufacturerCode')
                .leftJoinAndSelect('deliveryOrder.grade', 'grade', 'deliveryOrder.itemGrade = grade.gradeCode AND deliveryOrder.manufacturerCode = grade.manufacturerCode')
                .leftJoinAndSelect('deliveryOrder.subGrade', 'subGrade', 'deliveryOrder.subGradeCode = subGrade.subGradeCode AND deliveryOrder.manufacturerCode = subGrade.manufacturerCode');
            const raw = await queryBuilder.getOne();
            if (!raw) {
                throw new common_1.NotFoundException('Delivery order not found');
            }
            const deliveryOrder = {
                ...raw,
                copsCheese: Number(raw.copsPieces),
                lot: {
                    lotNumber: raw?.lot?.lotNumber,
                },
                paymentTerm: {
                    paymentTermCode: raw?.paymentTerm?.paymentCode,
                    paymentTermName: raw?.paymentTerm?.paymentName,
                    paymentPercentage: raw?.paymentTerm?.paymentPercentage,
                },
                party: {
                    partyCode: raw?.party?.partyCode,
                    partyName: raw?.party?.partyName,
                    partyAddress: raw?.party?.address,
                },
                grade: {
                    gradeCode: raw?.grade?.gradeCode,
                    gradeName: raw?.grade?.gradeName,
                },
                subGrade: {
                    subGradeCode: raw?.subGrade?.subGradeCode,
                    subGradeName: raw?.subGrade?.subGradeName,
                },
            };
            return deliveryOrder;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'DeliveryOrdersService.deliveryOrderDetails');
            throw error;
        }
    }
};
exports.DeliveryOrdersService = DeliveryOrdersService;
exports.DeliveryOrdersService = DeliveryOrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof repository_1.DealerOrderRepository !== "undefined" && repository_1.DealerOrderRepository) === "function" ? _a : Object, typeof (_b = typeof repository_1.DeliveryOrderRepository !== "undefined" && repository_1.DeliveryOrderRepository) === "function" ? _b : Object, typeof (_c = typeof repository_1.PaymentTermRepository !== "undefined" && repository_1.PaymentTermRepository) === "function" ? _c : Object, typeof (_d = typeof repository_1.DealerRepository !== "undefined" && repository_1.DealerRepository) === "function" ? _d : Object, typeof (_e = typeof repository_1.ManufacturerRepository !== "undefined" && repository_1.ManufacturerRepository) === "function" ? _e : Object, typeof (_f = typeof whatsapp_service_1.WhatsAppService !== "undefined" && whatsapp_service_1.WhatsAppService) === "function" ? _f : Object])
], DeliveryOrdersService);


/***/ }),
/* 237 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(238), exports);
__exportStar(__webpack_require__(239), exports);
__exportStar(__webpack_require__(240), exports);
__exportStar(__webpack_require__(241), exports);
__exportStar(__webpack_require__(242), exports);
__exportStar(__webpack_require__(243), exports);
__exportStar(__webpack_require__(244), exports);


/***/ }),
/* 238 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OrderDetailResDto = exports.OrderDetailLotDto = exports.OrderDetailPartyDto = exports.OrderDetailPartyGroupDto = exports.OrderDetailItemDto = exports.OrderDetailBillingPartyDto = void 0;
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
const class_transformer_1 = __webpack_require__(128);
class OrderDetailBillingPartyDto {
}
exports.OrderDetailBillingPartyDto = OrderDetailBillingPartyDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier for the billing party',
        example: '101',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailBillingPartyDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the billing party',
        example: 'John Doe Enterprise',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailBillingPartyDto.prototype, "partyName", void 0);
class OrderDetailItemDto {
}
exports.OrderDetailItemDto = OrderDetailItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The code representing the item',
        example: 'ITM001',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailItemDto.prototype, "itemCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the item',
        example: 'Polyester Yarn',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailItemDto.prototype, "itemName", void 0);
class OrderDetailPartyGroupDto {
}
exports.OrderDetailPartyGroupDto = OrderDetailPartyGroupDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The code of the party group',
        example: 'GRP001',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailPartyGroupDto.prototype, "groupCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the party group',
        example: 'Wholesalers',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailPartyGroupDto.prototype, "groupName", void 0);
class OrderDetailPartyDto {
}
exports.OrderDetailPartyDto = OrderDetailPartyDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique code for the party',
        example: 'PRTY001',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailPartyDto.prototype, "partyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the party',
        example: 'Main Distributor',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailPartyDto.prototype, "partyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The address of the party',
        example: '123 Main St',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailPartyDto.prototype, "partyAddress", void 0);
class OrderDetailLotDto {
}
exports.OrderDetailLotDto = OrderDetailLotDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique code for the lot',
        example: 'LOT-001',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailLotDto.prototype, "lotNumber", void 0);
class OrderDetailResDto {
}
exports.OrderDetailResDto = OrderDetailResDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique identifier for the order',
        example: 'TK001_D00003/1',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Manufacturer code', example: 'TK0001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Dealer code', example: 'D0001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "dealerCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The order number', example: 'D00003/1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "orderNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date the order was placed',
        example: '2024-03-27',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "orderDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of pieces in a box', example: 12 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "boxPieces", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total quantity of items ordered',
        example: 100.5,
    }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "itemQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of pieces per cop', example: 50 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "copsPieces", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rate per item', example: 15.75 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "itemRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Maximum Retail Price rate', example: 20.0 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "mrpRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total amount for the item', example: 1582.88 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "itemAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Timestamp when the order was entered',
        example: '2024-03-27T10:00:00Z',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "entryDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Current status of the order', example: 'P' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "orderStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date the order was approved',
        example: '2024-03-27T12:00:00Z',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "approvalDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Remarks added to the order',
        example: 'Urgent delivery required',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "orderRemark", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Alternative order number', example: 54321 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "orderNumber1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reference number for the order',
        example: 'REF-99',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "orderRefNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Approval status code', example: 'A' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_a = typeof enum_1.DeliveryOrderStatusEnum !== "undefined" && enum_1.DeliveryOrderStatusEnum) === "function" ? _a : Object)
], OrderDetailResDto.prototype, "approvalStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Name of the person who approved the order',
        example: 'Admin User',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "approvedByName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Quantity that has been approved',
        example: 100.0,
    }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "approvedQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Age percentage for the order', example: 5.5 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "agePercentage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Design identifier for the item',
        example: 'DSGN-01',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "itemDesign", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Color of the item', example: 'Red' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "itemColor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Shade name for the item color',
        example: 'Crimson',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "shadeName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of beam ends', example: 100 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "beamEnds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Width of the beam', example: 150.5 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "beamWidth", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Length of the beam', example: 3000.0 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "beamLength", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Creation timestamp',
        example: '2024-03-27T08:00:00Z',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Last update timestamp',
        example: '2024-03-27T09:00:00Z',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDetailResDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Billing party details',
        type: () => OrderDetailBillingPartyDto,
    }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => OrderDetailBillingPartyDto),
    __metadata("design:type", OrderDetailBillingPartyDto)
], OrderDetailResDto.prototype, "billingParty", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item details', type: () => OrderDetailItemDto }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", OrderDetailItemDto)
], OrderDetailResDto.prototype, "item", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'GST rate applied to the item', example: 18.0 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "gstRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Lot number for the item',
        type: () => OrderDetailLotDto,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", OrderDetailLotDto)
], OrderDetailResDto.prototype, "lot", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Party group details',
        type: () => OrderDetailPartyGroupDto,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", OrderDetailPartyGroupDto)
], OrderDetailResDto.prototype, "partyGroup", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Party details',
        type: () => OrderDetailPartyDto,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", OrderDetailPartyDto)
], OrderDetailResDto.prototype, "party", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total quantity sold', example: 80.0 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "saleQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Quantity in Delivery Order', example: 100.0 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "doQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Remaining balance quantity', example: 20.5 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], OrderDetailResDto.prototype, "balanceQuantity", void 0);


/***/ }),
/* 239 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OrderDropdownResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class OrderDropdownResDto {
}
exports.OrderDropdownResDto = OrderDropdownResDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'CMPM0001_ORD-00001',
        description: 'Order ID',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDropdownResDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'ORD-00001',
        description: 'Order Number',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], OrderDropdownResDto.prototype, "orderNumber", void 0);


/***/ }),
/* 240 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateDeliveryOrderResDto = void 0;
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
const class_transformer_1 = __webpack_require__(128);
class CreateDeliveryOrderResDto {
}
exports.CreateDeliveryOrderResDto = CreateDeliveryOrderResDto;
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        description: 'Unique identifier of the delivery order',
        example: 'TK0401_DO040011',
    }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ description: 'Manufacturer code', example: 'TK0001' }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ description: 'Billing party ID', example: 1 }),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "billingPartyId", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        description: 'Bill date',
        example: '2025-03-24T15:03:21.000Z',
    }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], CreateDeliveryOrderResDto.prototype, "billDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        description: 'Delivery order number',
        example: 'DO040011',
    }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "deliveryOrderNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Group code', example: '0001' }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "groupCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Party code', example: 'P00001' }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "partyCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Item code', example: 'IT001' }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "itemCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Order number', example: 'D00001/1' }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "orderNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Order date',
        example: '2025-03-24T00:00:00.000Z',
    }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], CreateDeliveryOrderResDto.prototype, "orderDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Scheduled quantity', example: 100 }),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "quantity", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Balance quantity', example: 100 }),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "balanceQuantity", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Box pieces', example: 10 }),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "boxPieces", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Order ID reference', example: 501 }),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "orderId", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Order rate', example: 15.5 }),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "orderRate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Lot number', example: 'LOT001' }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "lotNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Item grade', example: 'COMP13' }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "itemGrade", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Item rate', example: 100.5 }),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "itemRate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Sub grade code', example: 1 }),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "subGradeCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Payment code', example: 1 }),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "paymentCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Advance/commission received flag',
        example: true,
    }),
    __metadata("design:type", Boolean)
], CreateDeliveryOrderResDto.prototype, "advancedReceived", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Approval date',
        example: '2023-10-21T00:00:00.000Z',
    }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], CreateDeliveryOrderResDto.prototype, "approvalDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Approved by name', example: 'John Doe' }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "approvedByName", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Approved quantity', example: 0 }),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "approvedQuantity", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Approval remark',
        example: 'Approved for production',
    }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "approvalRemark", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Bill remark',
        example: 'Urgent delivery requested',
    }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "billRemark", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Cops pieces', example: 10 }),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "copsPieces", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'PDS company code', example: 'PDS-COMP' }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "pdsCompany", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'PDS branch code', example: 'BR-01' }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "pdsBranch", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'PDS transaction reference',
        example: 'TXN-123',
    }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "pdsTransaction", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'PDS quantity', example: 0 }),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "pdsQuantity", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Bill number sequence', example: 1 }),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "billNumber1", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Challan number',
        example: 'CH-2023-001',
    }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "challanNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Challan date',
        example: '2023-10-22T00:00:00.000Z',
    }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], CreateDeliveryOrderResDto.prototype, "challanDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Dispatched/sale quantity',
        example: 100,
    }),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "saleQuantity", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'E-way bill number',
        example: 'EWB-987654321',
    }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "ewayBillNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'E-way bill date',
        example: '2023-10-23T00:00:00.000Z',
    }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], CreateDeliveryOrderResDto.prototype, "ewayBillDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Vehicle number',
        example: 'MH-12-AB-1234',
    }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "vehicleNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'LR number', example: 'LR-5678' }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "lrNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'LR date',
        example: '2023-10-24T00:00:00.000Z',
    }),
    __metadata("design:type", typeof (_f = typeof Date !== "undefined" && Date) === "function" ? _f : Object)
], CreateDeliveryOrderResDto.prototype, "lrDate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'E-invoice number',
        example: 'INV-2023-0001',
    }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "eInvoiceNumber", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({ description: 'Dealer code', example: 'DD0022' }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "dealerCode", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Basic rate', example: 100 }),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "basicRate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'MRP rate', example: 30 }),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "mrpRate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Net/schedule rate', example: 100 }),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], CreateDeliveryOrderResDto.prototype, "netRate", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        description: 'Approval status',
        example: enum_1.DeliveryOrderStatusEnum.PENDING,
        enum: enum_1.DeliveryOrderStatusEnum,
    }),
    __metadata("design:type", String)
], CreateDeliveryOrderResDto.prototype, "approvalStatus", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        description: 'Record creation timestamp',
        example: '2025-03-24T15:03:21.341Z',
    }),
    __metadata("design:type", typeof (_g = typeof Date !== "undefined" && Date) === "function" ? _g : Object)
], CreateDeliveryOrderResDto.prototype, "createdAt", void 0);
__decorate([
    (0, class_transformer_1.Expose)(),
    (0, swagger_1.ApiProperty)({
        description: 'Record last update timestamp',
        example: '2025-03-24T15:03:21.341Z',
    }),
    __metadata("design:type", typeof (_h = typeof Date !== "undefined" && Date) === "function" ? _h : Object)
], CreateDeliveryOrderResDto.prototype, "updatedAt", void 0);


/***/ }),
/* 241 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaymentTermsDropdownResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class PaymentTermsDropdownResDto {
}
exports.PaymentTermsDropdownResDto = PaymentTermsDropdownResDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 510,
        description: 'Payment code',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], PaymentTermsDropdownResDto.prototype, "paymentCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'CD-1',
        description: 'Payment name',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], PaymentTermsDropdownResDto.prototype, "paymentName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'Payment percentage',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], PaymentTermsDropdownResDto.prototype, "paymentPercentage", void 0);


/***/ }),
/* 242 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetDeliveryListResDto = exports.DeliveryOrderDto = void 0;
const swagger_1 = __webpack_require__(127);
const dto_1 = __webpack_require__(145);
const class_transformer_1 = __webpack_require__(128);
class DeliveryOrderDto {
}
exports.DeliveryOrderDto = DeliveryOrderDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'D00003/1',
        description: 'Delivery order number',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "deliveryOrderNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'D00003/1',
        description: 'Order number',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "orderNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Party Group - 1',
        description: 'Party group name',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "partyGroup", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Party 1',
        description: 'Party name',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "partyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Item 1',
        description: 'Item name',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "itemName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'LOT001',
        description: 'Lot number',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "lotNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 100,
        description: 'Sale quantity in kilograms',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DeliveryOrderDto.prototype, "saleQuantityInKgs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 100,
        description: 'Delivery order quantity in kilograms',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DeliveryOrderDto.prototype, "doQuantityInKgs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 10,
        description: 'Balance quantity in kilograms',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DeliveryOrderDto.prototype, "balanceQuantityInKgs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 10,
        description: 'Approved quantity in kilograms',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DeliveryOrderDto.prototype, "approvedQuantityInKgs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Party Address 1',
        description: 'Party address',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '27CMPP0001D1Z1',
        description: 'GST number',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "gst", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Term 1',
        description: 'Payment terms',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "paymentTerms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 50,
        description: 'List price',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DeliveryOrderDto.prototype, "listPrice", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 150,
        description: 'Rate',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DeliveryOrderDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 100,
        description: 'Basic rate',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DeliveryOrderDto.prototype, "basicRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 100,
        description: 'Net rate',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DeliveryOrderDto.prototype, "netRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: true,
        description: 'Advance received flag',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Boolean)
], DeliveryOrderDto.prototype, "advanceReceived", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Grade 1',
        description: 'Grade',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "grade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'SG1',
        description: 'Sub grade',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "subGrade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 10,
        description: 'Number of box pieces',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DeliveryOrderDto.prototype, "boxPieces", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 10,
        description: 'Number of cops/cheese',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DeliveryOrderDto.prototype, "copsCheese", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2026-03-25T10:42:47.000Z',
        description: 'Delivery order date and time',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "doDateAndTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Urgent delivery requested',
        description: 'Remark',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "remark", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2026-03-12T18:30:00.000Z',
        description: 'Order date',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "orderDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'p',
        description: 'Delivery order status',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DeliveryOrderDto.prototype, "status", void 0);
class GetDeliveryListResDto {
}
exports.GetDeliveryListResDto = GetDeliveryListResDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: false,
        description: 'Error flag',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Boolean)
], GetDeliveryListResDto.prototype, "isError", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Delivery orders fetched successfully',
        description: 'Response message',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GetDeliveryListResDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [DeliveryOrderDto],
        description: 'Array of delivery orders',
    }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => DeliveryOrderDto),
    __metadata("design:type", Array)
], GetDeliveryListResDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: dto_1.MetaDto,
        description: 'Pagination metadata',
    }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => dto_1.MetaDto),
    __metadata("design:type", typeof (_a = typeof dto_1.MetaDto !== "undefined" && dto_1.MetaDto) === "function" ? _a : Object)
], GetDeliveryListResDto.prototype, "meta", void 0);


/***/ }),
/* 243 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdatedDeliveryOrderResDto = void 0;
const created_DO_res_dto_1 = __webpack_require__(240);
class UpdatedDeliveryOrderResDto extends created_DO_res_dto_1.CreateDeliveryOrderResDto {
}
exports.UpdatedDeliveryOrderResDto = UpdatedDeliveryOrderResDto;


/***/ }),
/* 244 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DoDataResDto = exports.SubGradeDto = exports.GradeDto = exports.PaymentTermDto = exports.LotDto = exports.PartyDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class PartyDto {
}
exports.PartyDto = PartyDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Party Code', example: 'P00001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], PartyDto.prototype, "partyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Party Name', example: 'Party 1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], PartyDto.prototype, "partyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Party Address', example: 'Party Address 1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], PartyDto.prototype, "partyAddress", void 0);
class LotDto {
}
exports.LotDto = LotDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Lot Number', example: 'LOT001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], LotDto.prototype, "lotNumber", void 0);
class PaymentTermDto {
}
exports.PaymentTermDto = PaymentTermDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Payment Term Code', example: 1 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], PaymentTermDto.prototype, "paymentTermCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Payment Term Name', example: 'Term 1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], PaymentTermDto.prototype, "paymentTermName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'Payment percentage',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], PaymentTermDto.prototype, "paymentPercentage", void 0);
class GradeDto {
}
exports.GradeDto = GradeDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Grade Code', example: 'GCMP01' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GradeDto.prototype, "gradeCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Grade Name', example: 'Grade 1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GradeDto.prototype, "gradeName", void 0);
class SubGradeDto {
}
exports.SubGradeDto = SubGradeDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sub Grade Code', example: 1 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], SubGradeDto.prototype, "subGradeCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sub Grade Name', example: 'Sub Grade 1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], SubGradeDto.prototype, "subGradeName", void 0);
class DoDataResDto {
}
exports.DoDataResDto = DoDataResDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Delivery Order ID', example: 'TK0001_D00003/1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Manufacturer Code', example: 'TK0001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Billing Party ID', example: 101 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "billingPartyId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Bill Date', example: '2026-01-15' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "billDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Delivery Order Number', example: 'D00003/1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "deliveryOrderNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Group Code', example: 'GRP001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "groupCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item Code', example: 'ITM001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "itemCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order Number', example: 'ORD00001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "orderNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order Date', example: '2026-01-10' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "orderDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Quantity', example: 500 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Balance Quantity', example: 120 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "balanceQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Box Pieces', example: 24 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "boxPieces", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order Id', example: 'TK0001_D00003/1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "orderId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order Rate', example: 50 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "orderRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item Grade', example: 'GCMP01' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "itemGrade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item Rate', example: 75.5 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "itemRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sub Grade Code', example: 1 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "subGradeCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Payment Code', example: 2 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "paymentCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Advanced Received', example: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Boolean)
], DoDataResDto.prototype, "advancedReceived", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Approval Date', example: '2026-01-16' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "approvalDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Approved By Name', example: 'John Doe' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "approvedByName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Approved Quantity', example: 450 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "approvedQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Approval Remark',
        example: 'Approved as per request',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "approvalRemark", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Bill Remark', example: 'Urgent delivery' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "billRemark", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Cops Cheese', example: 12 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "copsCheese", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'PDS Company', example: 'PDS Corp' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "pdsCompany", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'PDS Branch', example: 'Branch A' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "pdsBranch", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'PDS Transaction', example: 'TXN001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "pdsTransaction", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'DSP Quantity', example: 100 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "dspQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Bill Number 1', example: 5001 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "billNumber1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Challan Number', example: 'CHN001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "challanNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Challan Date', example: '2026-01-18' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "challanDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sale Quantity', example: 200 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "saleQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'E-Way Bill Number', example: 'EWB123456' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "ewayBillNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'E-Way Bill Date', example: '2026-01-20' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "ewayBillDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vehicle Number', example: 'MH12AB1234' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "vehicleNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'LR Number', example: 'LR001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "lrNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'LR Date', example: '2026-01-19' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "lrDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'E-Invoice Number', example: 'EINV00001' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "eInvoiceNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Dealer Code', example: 'D00003' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "dealerCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Basic Rate', example: 60.0 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "basicRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'MRP Rate', example: 100.0 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "mrpRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Net Rate', example: 85.0 }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DoDataResDto.prototype, "netRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Approval Status', example: 'P' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "approvalStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Created At', example: '2026-01-10T10:00:00Z' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Updated At', example: '2026-01-15T12:00:00Z' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], DoDataResDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Lot Details', type: () => LotDto }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => LotDto),
    __metadata("design:type", LotDto)
], DoDataResDto.prototype, "lot", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Party Details', type: () => PartyDto }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => PartyDto),
    __metadata("design:type", PartyDto)
], DoDataResDto.prototype, "party", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Payment Term Details',
        type: () => PaymentTermDto,
    }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => PaymentTermDto),
    __metadata("design:type", PaymentTermDto)
], DoDataResDto.prototype, "paymentTerm", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Grade Details', type: () => GradeDto }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => GradeDto),
    __metadata("design:type", GradeDto)
], DoDataResDto.prototype, "grade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sub Grade Details', type: () => SubGradeDto }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => SubGradeDto),
    __metadata("design:type", SubGradeDto)
], DoDataResDto.prototype, "subGrade", void 0);


/***/ }),
/* 245 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeliveryOrdersController = void 0;
const common_1 = __webpack_require__(3);
const delivery_orders_service_1 = __webpack_require__(236);
const swagger_1 = __webpack_require__(127);
const interface_1 = __webpack_require__(30);
const auth_1 = __webpack_require__(154);
const response_interceptor_1 = __webpack_require__(143);
const res_1 = __webpack_require__(237);
const req_1 = __webpack_require__(246);
const express_1 = __webpack_require__(173);
let DeliveryOrdersController = class DeliveryOrdersController {
    constructor(deliveryOrdersService) {
        this.deliveryOrdersService = deliveryOrdersService;
    }
    orderNumberDropdown(manufacturerCode, req) {
        const dealerCode = String(req.user.id);
        return this.deliveryOrdersService.orderNumberDropdown(manufacturerCode, dealerCode);
    }
    orderDetails(manufacturerCode, orderNumber, req) {
        const dealerCode = String(req.user.id);
        return this.deliveryOrdersService.orderDetails(manufacturerCode, dealerCode, orderNumber);
    }
    createDeliveryOrder(req, manufacturerCode, dto) {
        const dealerCode = String(req.user.id);
        return this.deliveryOrdersService.createDeliveryOrder(dto, dealerCode, manufacturerCode);
    }
    paymentTermsDropdown(manufacturerCode) {
        return this.deliveryOrdersService.paymentTermsDropdown(manufacturerCode);
    }
    deliveryOrderList(manufacturerCode, query, req) {
        const dealerCode = String(req.user.id);
        return this.deliveryOrdersService.deliveryOrderList(manufacturerCode, dealerCode, query);
    }
    updateDeliveryOrder(manufacturerCode, id, dto, req) {
        const dealerCode = req.user.id.toString();
        return this.deliveryOrdersService.updateDeliveryOrder(manufacturerCode, dealerCode, id, dto);
    }
    exportToExcel(manufacturerCode, req, res) {
        const dealerCode = String(req.user.id);
        res.set({
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Expose-Headers': 'content-disposition',
            'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept, Authorization',
        });
        return this.deliveryOrdersService.exportToExcel(manufacturerCode, dealerCode, res);
    }
    deliveryOrderDetails(manufacturerCode, req, id) {
        const dealerCode = String(req.user.id);
        return this.deliveryOrdersService.deliveryOrderDetails(manufacturerCode, dealerCode, id);
    }
};
exports.DeliveryOrdersController = DeliveryOrdersController;
__decorate([
    (0, common_1.Get)('order-dropdown'),
    (0, response_interceptor_1.Response)(res_1.OrderDropdownResDto, 'Order numbers fetched successfully'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Get order number dropdown',
        description: 'Returns a list of order numbers for the given manufacturer, used to populate dropdowns.',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'List of order numbers fetched successfully.',
        type: [res_1.OrderDropdownResDto],
    }),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_b = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _b : Object]),
    __metadata("design:returntype", typeof (_c = typeof Promise !== "undefined" && Promise) === "function" ? _c : Object)
], DeliveryOrdersController.prototype, "orderNumberDropdown", null);
__decorate([
    (0, common_1.Get)(':orderNumber/order-details'),
    (0, response_interceptor_1.Response)(res_1.OrderDetailResDto, 'Order details fetched successfully'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Get order details',
        description: 'Returns the details of a specific order for the given manufacturer and order number.',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Order details fetched successfully.',
        type: res_1.OrderDetailResDto,
    }),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __param(1, (0, common_1.Param)('orderNumber')),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, typeof (_d = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _d : Object]),
    __metadata("design:returntype", typeof (_e = typeof Promise !== "undefined" && Promise) === "function" ? _e : Object)
], DeliveryOrdersController.prototype, "orderDetails", null);
__decorate([
    (0, common_1.Post)('create-delivery-order'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Create delivery order' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Delivery order created successfully',
        type: res_1.CreateDeliveryOrderResDto,
    }),
    (0, response_interceptor_1.Response)(res_1.CreateDeliveryOrderResDto, 'Delivery order created successfully'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('manufacturerCode')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_f = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _f : Object, String, typeof (_g = typeof req_1.CreateDeliveryOrderDto !== "undefined" && req_1.CreateDeliveryOrderDto) === "function" ? _g : Object]),
    __metadata("design:returntype", typeof (_h = typeof Promise !== "undefined" && Promise) === "function" ? _h : Object)
], DeliveryOrdersController.prototype, "createDeliveryOrder", null);
__decorate([
    (0, common_1.Get)('payment-terms-dropdown'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, response_interceptor_1.Response)(res_1.PaymentTermsDropdownResDto, 'Payment terms fetched successfully'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get payment terms dropdown',
        description: 'Returns a list of payment terms for the given manufacturer, used to populate dropdowns.',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'List of payment terms fetched successfully.',
        type: [res_1.PaymentTermsDropdownResDto],
    }),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", typeof (_j = typeof Promise !== "undefined" && Promise) === "function" ? _j : Object)
], DeliveryOrdersController.prototype, "paymentTermsDropdown", null);
__decorate([
    (0, common_1.Get)('list'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Get delivery order list',
        description: 'Returns a list of delivery orders for the given manufacturer, used to populate dropdowns.',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'List of delivery orders fetched successfully.',
        type: res_1.GetDeliveryListResDto,
    }),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_k = typeof req_1.DeliveryOrderListReqDto !== "undefined" && req_1.DeliveryOrderListReqDto) === "function" ? _k : Object, typeof (_l = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _l : Object]),
    __metadata("design:returntype", typeof (_m = typeof Promise !== "undefined" && Promise) === "function" ? _m : Object)
], DeliveryOrdersController.prototype, "deliveryOrderList", null);
__decorate([
    (0, common_1.Patch)('update-delivery-order/:id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, response_interceptor_1.Response)(res_1.UpdatedDeliveryOrderResDto, 'Delivery order updated successfully'),
    (0, swagger_1.ApiOperation)({
        summary: 'Update delivery order',
        description: 'Update the delivery order for the given manufacturer and delivery order number.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the delivery order (delivery order number).',
        required: true,
        example: '1',
        type: String,
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Delivery order updated successfully.',
        type: res_1.UpdatedDeliveryOrderResDto,
    }),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, typeof (_o = typeof req_1.UpdateDeliveryOrderDto !== "undefined" && req_1.UpdateDeliveryOrderDto) === "function" ? _o : Object, typeof (_p = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _p : Object]),
    __metadata("design:returntype", typeof (_q = typeof Promise !== "undefined" && Promise) === "function" ? _q : Object)
], DeliveryOrdersController.prototype, "updateDeliveryOrder", null);
__decorate([
    (0, common_1.Get)('excel/export'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Export delivery orders to Excel .xlsx File' }),
    (0, swagger_1.ApiOkResponse)({ description: 'Delivery orders exported successfully' }),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_r = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _r : Object, typeof (_s = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _s : Object]),
    __metadata("design:returntype", void 0)
], DeliveryOrdersController.prototype, "exportToExcel", null);
__decorate([
    (0, common_1.Get)(':id/details'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, response_interceptor_1.Response)(res_1.DoDataResDto, 'Delivery order details fetched successfully'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get delivery order details',
        description: 'Returns the delivery order details for the given manufacturer and order number.',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Delivery order details fetched successfully.',
        type: res_1.DoDataResDto,
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the delivery order (delivery order number).',
        required: true,
        example: '1',
        type: String,
    }),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_t = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _t : Object, String]),
    __metadata("design:returntype", typeof (_u = typeof Promise !== "undefined" && Promise) === "function" ? _u : Object)
], DeliveryOrdersController.prototype, "deliveryOrderDetails", null);
exports.DeliveryOrdersController = DeliveryOrdersController = __decorate([
    (0, swagger_1.ApiTags)('Delivery Orders Management'),
    (0, common_1.Controller)(':manufacturerCode/delivery-orders'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiParam)({
        name: 'manufacturerCode',
        description: 'Manufacturer Code',
        required: true,
        example: 'TK0001',
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof delivery_orders_service_1.DeliveryOrdersService !== "undefined" && delivery_orders_service_1.DeliveryOrdersService) === "function" ? _a : Object])
], DeliveryOrdersController);


/***/ }),
/* 246 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(247), exports);
__exportStar(__webpack_require__(248), exports);
__exportStar(__webpack_require__(249), exports);


/***/ }),
/* 247 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateDeliveryOrderDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class CreateDeliveryOrderDto {
    constructor() {
        this.advancedReceived = false;
    }
}
exports.CreateDeliveryOrderDto = CreateDeliveryOrderDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Order number', example: 'D00003/1' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDeliveryOrderDto.prototype, "orderNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Billing party ID', example: 1 }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateDeliveryOrderDto.prototype, "billingPartyId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Bill date', example: '0001' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDeliveryOrderDto.prototype, "groupCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Item code', example: 'IT001' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDeliveryOrderDto.prototype, "itemCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Lot number', example: 'LOT001' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDeliveryOrderDto.prototype, "lotNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Order date', example: '2026-03-24' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], CreateDeliveryOrderDto.prototype, "orderDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Party code', example: 'P00013' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDeliveryOrderDto.prototype, "partyCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Payment code', example: 1 }),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateDeliveryOrderDto.prototype, "paymentCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Item grade', example: 'GCMP13' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDeliveryOrderDto.prototype, "itemGrade", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Sub grade code', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateDeliveryOrderDto.prototype, "subGradeCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Cops pieces', example: 10 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateDeliveryOrderDto.prototype, "boxPieces", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Cops pieces', example: 10 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateDeliveryOrderDto.prototype, "copsPieces", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Quantity', example: 100 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateDeliveryOrderDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Bill remark',
        example: 'Urgent delivery requested',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDeliveryOrderDto.prototype, "billRemark", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Advanced received', example: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => value ?? false),
    __metadata("design:type", Boolean)
], CreateDeliveryOrderDto.prototype, "advancedReceived", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Basic rate', example: 100 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateDeliveryOrderDto.prototype, "basicRate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Net rate', example: 100 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateDeliveryOrderDto.prototype, "netRate", void 0);


/***/ }),
/* 248 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeliveryOrderListReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class DeliveryOrderListReqDto {
    constructor() {
        this.page = 1;
        this.limit = 10;
    }
}
exports.DeliveryOrderListReqDto = DeliveryOrderListReqDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Search by delivery order number, party name',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], DeliveryOrderListReqDto.prototype, "search", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 1, description: 'Page number' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DeliveryOrderListReqDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 10, description: 'Number of items per page' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], DeliveryOrderListReqDto.prototype, "limit", void 0);


/***/ }),
/* 249 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateDeliveryOrderDto = void 0;
const swagger_1 = __webpack_require__(127);
const create_DO_req_dto_1 = __webpack_require__(247);
class UpdateDeliveryOrderDto extends (0, swagger_1.PartialType)(create_DO_req_dto_1.CreateDeliveryOrderDto) {
}
exports.UpdateDeliveryOrderDto = UpdateDeliveryOrderDto;


/***/ }),
/* 250 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DashboardModule = void 0;
const common_1 = __webpack_require__(3);
const dashboard_controller_1 = __webpack_require__(251);
const dashboard_service_1 = __webpack_require__(252);
let DashboardModule = class DashboardModule {
};
exports.DashboardModule = DashboardModule;
exports.DashboardModule = DashboardModule = __decorate([
    (0, common_1.Module)({
        controllers: [dashboard_controller_1.DashboardController],
        providers: [dashboard_service_1.DashboardService],
    })
], DashboardModule);


/***/ }),
/* 251 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DashboardController = void 0;
const common_1 = __webpack_require__(3);
const swagger_1 = __webpack_require__(127);
const dashboard_service_1 = __webpack_require__(252);
const auth_1 = __webpack_require__(154);
const interface_1 = __webpack_require__(30);
const req_1 = __webpack_require__(253);
const res_1 = __webpack_require__(255);
const response_interceptor_1 = __webpack_require__(143);
let DashboardController = class DashboardController {
    constructor(dashboardService) {
        this.dashboardService = dashboardService;
    }
    async getDealerDashboardData(req, manufacturerCode, dto) {
        return await this.dashboardService.getDashboardData(req, manufacturerCode, dto);
    }
};
exports.DashboardController = DashboardController;
__decorate([
    (0, common_1.Get)('stats'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Get dealer dashboard data',
    }),
    (0, swagger_1.ApiOkResponse)({
        type: res_1.GetDealerDashboardResDto,
        description: 'Dealer Dashboard data fetched successfully',
    }),
    (0, response_interceptor_1.Response)(res_1.GetDealerDashboardResDto, 'Dealer Dashboard data fetched successfully'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('manufacturerCode')),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _b : Object, String, typeof (_c = typeof req_1.GetDealerDashboardReqDto !== "undefined" && req_1.GetDealerDashboardReqDto) === "function" ? _c : Object]),
    __metadata("design:returntype", typeof (_d = typeof Promise !== "undefined" && Promise) === "function" ? _d : Object)
], DashboardController.prototype, "getDealerDashboardData", null);
exports.DashboardController = DashboardController = __decorate([
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiTags)('Dealer Dashboard'),
    (0, swagger_1.ApiParam)({
        name: 'manufacturerCode',
        description: 'Manufacturer code of the dealer',
        example: 'CMPM0001',
        type: String,
    }),
    (0, common_1.Controller)('/:manufacturerCode/dashboard'),
    __metadata("design:paramtypes", [typeof (_a = typeof dashboard_service_1.DashboardService !== "undefined" && dashboard_service_1.DashboardService) === "function" ? _a : Object])
], DashboardController);


/***/ }),
/* 252 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DashboardService = void 0;
const common_1 = __webpack_require__(3);
const repository_1 = __webpack_require__(70);
const enum_1 = __webpack_require__(15);
const logger_1 = __webpack_require__(6);
let DashboardService = class DashboardService {
    constructor(dealerRepository, dealerOrderRepository, manufacturerRepository, complaintRepository, syncStatusRepository) {
        this.dealerRepository = dealerRepository;
        this.dealerOrderRepository = dealerOrderRepository;
        this.manufacturerRepository = manufacturerRepository;
        this.complaintRepository = complaintRepository;
        this.syncStatusRepository = syncStatusRepository;
    }
    async validateManufacturer(manufacturerCode) {
        const manufacturer = await this.manufacturerRepository.findOne({
            where: { manufacturerCode },
        });
        if (!manufacturer) {
            throw new common_1.BadRequestException(`Invalid manufacturer code: ${manufacturerCode}`);
        }
        return manufacturer;
    }
    async validateDealer(dealerCode, manufacturerCode) {
        const dealer = await this.dealerRepository.findOne({
            where: { dealerCode },
        });
        if (!dealer || !dealer.manufacturerCodes?.includes(manufacturerCode)) {
            throw new common_1.BadRequestException(`Invalid manufacturer code for this dealer: ${manufacturerCode}`);
        }
        return dealer;
    }
    async getDashboardData(req, manufacturerCode, dto) {
        try {
            await this.validateManufacturer(manufacturerCode);
            const { dealerCode } = await this.validateDealer(String(req.user.id), manufacturerCode);
            const [dealerOrdersRaw, dealerComplaintRaw, lastSyncRaw] = await Promise.all([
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
                    orderStatus: enum_1.DealerOrderStatusEnum.PENDING,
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
                    openStatus: enum_1.ComplaintStatusEnum.OPEN,
                    closeStatus: enum_1.ComplaintStatusEnum.CLOSE,
                })
                    .getRawOne(),
                this.syncStatusRepository
                    .createQueryBuilder('sync')
                    .select('MAX(sync.lastSyncAt)', 'lastSyncAt')
                    .where('sync.manufacturerCode = :manufacturerCode', {
                    manufacturerCode,
                })
                    .andWhere('sync.status = :status', { status: enum_1.SyncStatus.SUCCESS })
                    .andWhere('sync.remarks = :remarks', {
                    remarks: enum_1.SyncRemarks.UPLOAD,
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
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'DashboardService');
            throw error;
        }
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof repository_1.DealerRepository !== "undefined" && repository_1.DealerRepository) === "function" ? _a : Object, typeof (_b = typeof repository_1.DealerOrderRepository !== "undefined" && repository_1.DealerOrderRepository) === "function" ? _b : Object, typeof (_c = typeof repository_1.ManufacturerRepository !== "undefined" && repository_1.ManufacturerRepository) === "function" ? _c : Object, typeof (_d = typeof repository_1.ComplaintRepository !== "undefined" && repository_1.ComplaintRepository) === "function" ? _d : Object, typeof (_e = typeof repository_1.SyncStatusRepository !== "undefined" && repository_1.SyncStatusRepository) === "function" ? _e : Object])
], DashboardService);


/***/ }),
/* 253 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(254), exports);


/***/ }),
/* 254 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetDealerDashboardReqDto = void 0;
const class_validator_1 = __webpack_require__(129);
const swagger_1 = __webpack_require__(127);
class GetDealerDashboardReqDto {
}
exports.GetDealerDashboardReqDto = GetDealerDashboardReqDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date in DD-MM-YYYY format',
        example: '24-03-2026',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{2}-\d{2}-\d{4}$/, {
        message: 'date must be in DD-MM-YYYY format',
    }),
    __metadata("design:type", String)
], GetDealerDashboardReqDto.prototype, "date", void 0);


/***/ }),
/* 255 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(256), exports);


/***/ }),
/* 256 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetDealerDashboardResDto = exports.LastSyncResDto = exports.DealerOrderStatsResDto = exports.DealerComplaintStatsResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class DealerComplaintStatsResDto {
}
exports.DealerComplaintStatsResDto = DealerComplaintStatsResDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total number of open/pending complaints',
        example: 5,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DealerComplaintStatsResDto.prototype, "open", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total number of closed complaints',
        example: 10,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DealerComplaintStatsResDto.prototype, "close", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total number of complaints',
        example: 15,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DealerComplaintStatsResDto.prototype, "total", void 0);
class DealerOrderStatsResDto {
}
exports.DealerOrderStatsResDto = DealerOrderStatsResDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total number of pending orders',
        example: 5,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DealerOrderStatsResDto.prototype, "pending", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total quantity of items in orders',
        example: 100,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], DealerOrderStatsResDto.prototype, "quantity", void 0);
class LastSyncResDto {
}
exports.LastSyncResDto = LastSyncResDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2026-03-20T10:30:00.000Z',
        description: 'Last successful upload sync timestamp',
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], LastSyncResDto.prototype, "lastSyncAt", void 0);
class GetDealerDashboardResDto {
}
exports.GetDealerDashboardResDto = GetDealerDashboardResDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Dealer order',
        type: DealerOrderStatsResDto,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", DealerOrderStatsResDto)
], GetDealerDashboardResDto.prototype, "orders", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Dealer complaint',
        type: DealerComplaintStatsResDto,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", DealerComplaintStatsResDto)
], GetDealerDashboardResDto.prototype, "complaints", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Last sync data',
        type: LastSyncResDto,
    }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", LastSyncResDto)
], GetDealerDashboardResDto.prototype, "lastSyncData", void 0);


/***/ }),
/* 257 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.WhatsAppModule = void 0;
const common_1 = __webpack_require__(3);
const whatsapp_service_1 = __webpack_require__(176);
let WhatsAppModule = class WhatsAppModule {
};
exports.WhatsAppModule = WhatsAppModule;
exports.WhatsAppModule = WhatsAppModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [whatsapp_service_1.WhatsAppService],
        exports: [whatsapp_service_1.WhatsAppService],
    })
], WhatsAppModule);


/***/ }),
/* 258 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OutstandingReportModule = void 0;
const common_1 = __webpack_require__(3);
const outstanding_report_service_1 = __webpack_require__(259);
const outstanding_report_controller_1 = __webpack_require__(260);
let OutstandingReportModule = class OutstandingReportModule {
};
exports.OutstandingReportModule = OutstandingReportModule;
exports.OutstandingReportModule = OutstandingReportModule = __decorate([
    (0, common_1.Module)({
        controllers: [outstanding_report_controller_1.OutstandingReportController],
        providers: [outstanding_report_service_1.OutstandingReportService],
    })
], OutstandingReportModule);


/***/ }),
/* 259 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OutstandingReportService = void 0;
const common_1 = __webpack_require__(3);
const logger_1 = __webpack_require__(6);
const repository_1 = __webpack_require__(70);
const typeorm_1 = __webpack_require__(13);
let OutstandingReportService = class OutstandingReportService {
    constructor(outstandingReportRepository, manufacturerRepository) {
        this.outstandingReportRepository = outstandingReportRepository;
        this.manufacturerRepository = manufacturerRepository;
    }
    async validateManufacturer(manufacturerCode) {
        const validManufacturer = await this.manufacturerRepository.findOne({
            where: {
                manufacturerCode,
            },
        });
        if (!validManufacturer) {
            throw new common_1.BadRequestException(`Manufacturer with code ${manufacturerCode} does not exist.`);
        }
    }
    async createFormat(manufacturerCode, dto, dealerCode, dealerName) {
        try {
            const { formatName, formatColumns, groupByColumns } = dto;
            await this.validateManufacturer(manufacturerCode);
            const existingFormat = await this.outstandingReportRepository.findOne({
                where: {
                    dealerCode,
                    manufacturerCode,
                    formatName,
                },
            });
            if (existingFormat) {
                throw new common_1.ConflictException(`Format with name ${formatName} already exists for this dealer.`);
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
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'outstanding-report.service.createFormat');
            throw error;
        }
    }
    async getFormatsDropdown(manufacturerCode, dealerCode) {
        try {
            await this.validateManufacturer(manufacturerCode);
            return (await this.outstandingReportRepository.find({
                select: ['id', 'formatName'],
                where: {
                    manufacturerCode,
                    dealerCode,
                },
            }));
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'outstanding-report.service.getFormatsDropdown');
            throw error;
        }
    }
    async getFormatById(manufacturerCode, id, dealerCode) {
        try {
            await this.validateManufacturer(manufacturerCode);
            const format = await this.outstandingReportRepository.findOne({
                where: {
                    id,
                    dealerCode,
                    manufacturerCode,
                },
            });
            return format;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'outstanding-report.service.getFormatById');
            throw error;
        }
    }
    async updateFormatById(manufacturerCode, id, dto, dealerCode, dealerName) {
        try {
            await this.validateManufacturer(manufacturerCode);
            const existingFormat = await this.outstandingReportRepository.findOne({
                where: {
                    id,
                    dealerCode,
                    manufacturerCode,
                },
            });
            if (!existingFormat) {
                throw new common_1.NotFoundException(`Format with id ${id} does not exist for this dealer.`);
            }
            if (dto.formatName && dto.formatName !== existingFormat.formatName) {
                const duplicateFormat = await this.outstandingReportRepository.findOne({
                    where: {
                        dealerCode,
                        manufacturerCode,
                        formatName: dto.formatName,
                        id: (0, typeorm_1.Not)(id),
                    },
                });
                if (duplicateFormat) {
                    throw new common_1.ConflictException(`Format with name ${dto.formatName} already exists for this dealer.`);
                }
            }
            Object.assign(existingFormat, dto, {
                updatedBy: dealerName,
            });
            return (await this.outstandingReportRepository.save(existingFormat));
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'outstanding-report.service.updateFormatById');
            throw error;
        }
    }
    async deleteFormatById(manufacturerCode, id, dealerCode) {
        try {
            await this.validateManufacturer(manufacturerCode);
            const deleteResult = await this.outstandingReportRepository.delete({
                id,
                dealerCode,
                manufacturerCode,
            });
            if (deleteResult.affected === 0) {
                throw new common_1.NotFoundException(`Format with id ${id} does not exist for this dealer.`);
            }
            return;
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'outstanding-report.service.deleteFormatById');
            throw error;
        }
    }
};
exports.OutstandingReportService = OutstandingReportService;
exports.OutstandingReportService = OutstandingReportService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof repository_1.OutstandingFormatRepository !== "undefined" && repository_1.OutstandingFormatRepository) === "function" ? _a : Object, typeof (_b = typeof repository_1.ManufacturerRepository !== "undefined" && repository_1.ManufacturerRepository) === "function" ? _b : Object])
], OutstandingReportService);


/***/ }),
/* 260 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OutstandingReportController = void 0;
const common_1 = __webpack_require__(3);
const outstanding_report_service_1 = __webpack_require__(259);
const swagger_1 = __webpack_require__(127);
const auth_1 = __webpack_require__(154);
const req_1 = __webpack_require__(261);
const interface_1 = __webpack_require__(30);
const res_1 = __webpack_require__(264);
const response_interceptor_1 = __webpack_require__(143);
const dto_1 = __webpack_require__(145);
let OutstandingReportController = class OutstandingReportController {
    constructor(outstandingReportService) {
        this.outstandingReportService = outstandingReportService;
    }
    async createFormat(manufacturerCode, dto, req) {
        const dealerCode = String(req.user.id);
        const dealerName = req.user.name;
        return this.outstandingReportService.createFormat(manufacturerCode, dto, dealerCode, dealerName);
    }
    getFormatsDropdown(manufacturerCode, req) {
        const dealerCode = String(req.user.id);
        return this.outstandingReportService.getFormatsDropdown(manufacturerCode, dealerCode);
    }
    getFormatById(manufacturerCode, id, req) {
        const dealerCode = String(req.user.id);
        return this.outstandingReportService.getFormatById(manufacturerCode, id, dealerCode);
    }
    updateFormatById(manufacturerCode, id, dto, req) {
        const dealerCode = String(req.user.id);
        const dealerName = req.user.name;
        return this.outstandingReportService.updateFormatById(manufacturerCode, id, dto, dealerCode, dealerName);
    }
    deleteFormatById(manufacturerCode, id, req) {
        const dealerCode = String(req.user.id);
        return this.outstandingReportService.deleteFormatById(manufacturerCode, id, dealerCode);
    }
};
exports.OutstandingReportController = OutstandingReportController;
__decorate([
    (0, common_1.Post)('create-format'),
    (0, swagger_1.ApiOperation)({ summary: 'Create outstanding report format' }),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiCreatedResponse)({
        description: 'Format created successfully',
        type: res_1.CreateFormatResDto,
    }),
    (0, response_interceptor_1.Response)(res_1.CreateFormatResDto, 'Format created successfully'),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_b = typeof req_1.CreateOutstandingReportFormatDto !== "undefined" && req_1.CreateOutstandingReportFormatDto) === "function" ? _b : Object, typeof (_c = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _c : Object]),
    __metadata("design:returntype", typeof (_d = typeof Promise !== "undefined" && Promise) === "function" ? _d : Object)
], OutstandingReportController.prototype, "createFormat", null);
__decorate([
    (0, common_1.Get)('get-formats-dropdown'),
    (0, swagger_1.ApiOperation)({ summary: 'Get format list for dropdown' }),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOkResponse)({
        description: 'Format list dropdown fetched successfully',
        type: [res_1.GetFormatDropdownResDto],
    }),
    (0, response_interceptor_1.Response)(res_1.GetFormatDropdownResDto, 'Format list dropdown fetched successfully'),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_e = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _e : Object]),
    __metadata("design:returntype", typeof (_f = typeof Promise !== "undefined" && Promise) === "function" ? _f : Object)
], OutstandingReportController.prototype, "getFormatsDropdown", null);
__decorate([
    (0, common_1.Get)('format/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get outstanding report format' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Outstanding report format',
        type: res_1.GetFormatByIdResDto,
    }),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, response_interceptor_1.Response)(res_1.GetFormatByIdResDto, 'Format fetched successfully'),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Format id',
        type: Number,
        required: true,
    }),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, typeof (_g = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _g : Object]),
    __metadata("design:returntype", typeof (_h = typeof Promise !== "undefined" && Promise) === "function" ? _h : Object)
], OutstandingReportController.prototype, "getFormatById", null);
__decorate([
    (0, common_1.Patch)('edit-format/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update outstanding report format' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Format updated successfully',
        type: res_1.UpdatedFormatResDto,
    }),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, response_interceptor_1.Response)(res_1.UpdatedFormatResDto, 'Format updated successfully'),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Format id',
        type: Number,
        required: true,
    }),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, typeof (_j = typeof req_1.EditFormatReqDto !== "undefined" && req_1.EditFormatReqDto) === "function" ? _j : Object, typeof (_k = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _k : Object]),
    __metadata("design:returntype", typeof (_l = typeof Promise !== "undefined" && Promise) === "function" ? _l : Object)
], OutstandingReportController.prototype, "updateFormatById", null);
__decorate([
    (0, common_1.Delete)('delete-format/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete outstanding report format' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Format deleted successfully',
    }),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, response_interceptor_1.Response)(dto_1.EmptyResDto, 'Format deleted successfully'),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Format id',
        type: Number,
        required: true,
    }),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, typeof (_m = typeof interface_1.AuthRequest !== "undefined" && interface_1.AuthRequest) === "function" ? _m : Object]),
    __metadata("design:returntype", typeof (_o = typeof Promise !== "undefined" && Promise) === "function" ? _o : Object)
], OutstandingReportController.prototype, "deleteFormatById", null);
exports.OutstandingReportController = OutstandingReportController = __decorate([
    (0, swagger_1.ApiTags)('Outstanding Report Management'),
    (0, common_1.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiParam)({
        name: 'manufacturerCode',
        description: 'Manufacturer code',
        type: String,
        required: true,
    }),
    (0, common_1.Controller)(':manufacturerCode/outstanding-report'),
    __metadata("design:paramtypes", [typeof (_a = typeof outstanding_report_service_1.OutstandingReportService !== "undefined" && outstanding_report_service_1.OutstandingReportService) === "function" ? _a : Object])
], OutstandingReportController);


/***/ }),
/* 261 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(262), exports);
__exportStar(__webpack_require__(263), exports);


/***/ }),
/* 262 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateOutstandingReportFormatDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
const class_validator_1 = __webpack_require__(129);
class FormatColumn {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Key of the column',
        example: 'companyName',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Key is required' }),
    __metadata("design:type", String)
], FormatColumn.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Label of the column',
        example: 'Company Name',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Label is required' }),
    __metadata("design:type", String)
], FormatColumn.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sequence of the column', example: 1 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Sequence is required' }),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], FormatColumn.prototype, "sequence", void 0);
class CreateOutstandingReportFormatDto {
}
exports.CreateOutstandingReportFormatDto = CreateOutstandingReportFormatDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Format name', example: 'Tech Mahindra' }),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value.trim()),
    (0, class_validator_1.IsNotEmpty)({ message: 'Format name is required' }),
    __metadata("design:type", String)
], CreateOutstandingReportFormatDto.prototype, "formatName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Format Column',
        type: [FormatColumn],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Format Column is required' }),
    (0, class_transformer_1.Type)(() => FormatColumn),
    __metadata("design:type", Array)
], CreateOutstandingReportFormatDto.prototype, "formatColumns", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Group By Column',
        type: [FormatColumn],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Group Column is required' }),
    (0, class_transformer_1.Type)(() => FormatColumn),
    __metadata("design:type", Array)
], CreateOutstandingReportFormatDto.prototype, "groupByColumns", void 0);


/***/ }),
/* 263 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.EditFormatReqDto = void 0;
const swagger_1 = __webpack_require__(127);
const create_format_req_dto_1 = __webpack_require__(262);
class EditFormatReqDto extends (0, swagger_1.PartialType)(create_format_req_dto_1.CreateOutstandingReportFormatDto) {
}
exports.EditFormatReqDto = EditFormatReqDto;


/***/ }),
/* 264 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(265), exports);
__exportStar(__webpack_require__(266), exports);
__exportStar(__webpack_require__(267), exports);
__exportStar(__webpack_require__(268), exports);


/***/ }),
/* 265 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateFormatResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class FormatColumn {
}
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Key of the column', example: 'companyName' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], FormatColumn.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Label of the column', example: 'Company Name' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], FormatColumn.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sequence of the column', example: 1 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], FormatColumn.prototype, "sequence", void 0);
class CreateFormatResDto {
}
exports.CreateFormatResDto = CreateFormatResDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Format ID', example: 1 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], CreateFormatResDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Format Name', example: 'Outstanding Report' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], CreateFormatResDto.prototype, "formatName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Format Columns',
        example: FormatColumn,
        type: FormatColumn,
    }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => FormatColumn),
    __metadata("design:type", Array)
], CreateFormatResDto.prototype, "formatColumns", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Group By Columns',
        example: FormatColumn,
        type: FormatColumn,
    }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => FormatColumn),
    __metadata("design:type", Array)
], CreateFormatResDto.prototype, "groupByColumns", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Manufacturer Code', example: '123456' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], CreateFormatResDto.prototype, "manufacturerCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Created By', example: 'Dealer 1' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], CreateFormatResDto.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is Default Format', example: false }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Boolean)
], CreateFormatResDto.prototype, "isDefault", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is Active', example: true }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Boolean)
], CreateFormatResDto.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Created At', example: new Date() }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], CreateFormatResDto.prototype, "createdAt", void 0);


/***/ }),
/* 266 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetFormatDropdownResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class GetFormatDropdownResDto {
}
exports.GetFormatDropdownResDto = GetFormatDropdownResDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Format ID', example: 123 }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Number)
], GetFormatDropdownResDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Format Name', example: 'Tech Mahindra' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GetFormatDropdownResDto.prototype, "formatName", void 0);


/***/ }),
/* 267 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetFormatByIdResDto = void 0;
const swagger_1 = __webpack_require__(127);
const create_format_res_dto_1 = __webpack_require__(265);
const class_transformer_1 = __webpack_require__(128);
class GetFormatByIdResDto extends create_format_res_dto_1.CreateFormatResDto {
}
exports.GetFormatByIdResDto = GetFormatByIdResDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Updated by', example: 'Rahul Patel' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GetFormatByIdResDto.prototype, "updatedBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Updated at', example: new Date() }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], GetFormatByIdResDto.prototype, "updatedAt", void 0);


/***/ }),
/* 268 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdatedFormatResDto = void 0;
const get_format_by_id_res_dto_1 = __webpack_require__(267);
class UpdatedFormatResDto extends get_format_by_id_res_dto_1.GetFormatByIdResDto {
}
exports.UpdatedFormatResDto = UpdatedFormatResDto;


/***/ }),
/* 269 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LedgerModule = void 0;
const common_1 = __webpack_require__(3);
const ledger_controller_1 = __webpack_require__(270);
const ledger_service_1 = __webpack_require__(271);
let LedgerModule = class LedgerModule {
};
exports.LedgerModule = LedgerModule;
exports.LedgerModule = LedgerModule = __decorate([
    (0, common_1.Module)({
        controllers: [ledger_controller_1.LedgerController],
        providers: [ledger_service_1.LedgerService],
    })
], LedgerModule);


/***/ }),
/* 270 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LedgerController = void 0;
const common_1 = __webpack_require__(3);
const ledger_service_1 = __webpack_require__(271);
const swagger_1 = __webpack_require__(127);
const common_2 = __webpack_require__(3);
const auth_1 = __webpack_require__(154);
const res_1 = __webpack_require__(272);
const response_interceptor_1 = __webpack_require__(143);
let LedgerController = class LedgerController {
    constructor(ledgerService) {
        this.ledgerService = ledgerService;
    }
    async getBillingParty(manufacturerCode) {
        return await this.ledgerService.getBillingParty(manufacturerCode);
    }
};
exports.LedgerController = LedgerController;
__decorate([
    (0, common_1.Get)('billing-party-dropdown'),
    (0, response_interceptor_1.Response)(res_1.GetLedgerBillingPartyListResDto, 'Billing Party List fetched successfully'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Get Billing Party List Data',
        description: 'Returns a list of Billing Party Data .',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'List of Billing Party Data fetched successfully.',
        type: res_1.GetLedgerBillingPartyListResDto,
    }),
    __param(0, (0, common_1.Param)('manufacturerCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", typeof (_b = typeof Promise !== "undefined" && Promise) === "function" ? _b : Object)
], LedgerController.prototype, "getBillingParty", null);
exports.LedgerController = LedgerController = __decorate([
    (0, swagger_1.ApiTags)('Ledger'),
    (0, common_1.Controller)(':manufacturerCode/ledger'),
    (0, common_2.UseGuards)(auth_1.JwtGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiParam)({
        name: 'manufacturerCode',
        description: 'Manufacturer Code',
        type: String,
        required: true,
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof ledger_service_1.LedgerService !== "undefined" && ledger_service_1.LedgerService) === "function" ? _a : Object])
], LedgerController);


/***/ }),
/* 271 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LedgerService = void 0;
const common_1 = __webpack_require__(3);
const repository_1 = __webpack_require__(70);
const logger_1 = __webpack_require__(6);
let LedgerService = class LedgerService {
    constructor(accountLedgerRepository) {
        this.accountLedgerRepository = accountLedgerRepository;
    }
    async getBillingParty(manufacturerCode) {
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
        }
        catch (error) {
            logger_1.Logger.error(error.message, error, 'ledger.service.getBillingParty');
            throw error;
        }
    }
};
exports.LedgerService = LedgerService;
exports.LedgerService = LedgerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof repository_1.AccountLedgerRepository !== "undefined" && repository_1.AccountLedgerRepository) === "function" ? _a : Object])
], LedgerService);


/***/ }),
/* 272 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(273), exports);


/***/ }),
/* 273 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetLedgerBillingPartyListResDto = void 0;
const swagger_1 = __webpack_require__(127);
const class_transformer_1 = __webpack_require__(128);
class GetLedgerBillingPartyListResDto {
}
exports.GetLedgerBillingPartyListResDto = GetLedgerBillingPartyListResDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Amit Shah' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GetLedgerBillingPartyListResDto.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Amit Shah' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], GetLedgerBillingPartyListResDto.prototype, "value", void 0);


/***/ }),
/* 274 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.getTokenFromHeader = exports.exceptionFilterPipe = exports.validationPipe = exports.cors = exports.helmet = exports.swagger = void 0;
const swagger_1 = __webpack_require__(127);
const enum_1 = __webpack_require__(15);
const express_basic_auth_1 = __importDefault(__webpack_require__(275));
const http_exception_filter_1 = __webpack_require__(276);
const common_1 = __webpack_require__(3);
const validation_exception_1 = __webpack_require__(277);
const swagger = (builder) => {
    if (builder.mode == enum_1.EnvironmentEnum.Producation && builder.credentials) {
        builder.app.use([`/${builder.path}`], (0, express_basic_auth_1.default)({ challenge: true, users: builder.credentials }));
    }
    const swaggerDocumentBuilder = new swagger_1.DocumentBuilder()
        .setTitle(builder.title)
        .setDescription(builder.description)
        .setVersion(builder.version)
        .addBearerAuth();
    builder.servers.forEach((server) => {
        swaggerDocumentBuilder.addServer(server.url, server.description);
    });
    const document = swagger_1.SwaggerModule.createDocument(builder.app, swaggerDocumentBuilder.build(), {});
    swagger_1.SwaggerModule.setup('docs', builder.app, document, {
        swaggerOptions: {
            persistAuthorization: true,
            filter: true,
            tryItOutEnabled: true,
        },
    });
};
exports.swagger = swagger;
const helmet = (app) => {
    app.disable('x-powered-by');
    app.disable('X-Powered-By');
};
exports.helmet = helmet;
const cors = (app) => {
    app.enableCors({
        origin: '*',
    });
};
exports.cors = cors;
const validationPipe = (app) => {
    app.useGlobalFilters(new http_exception_filter_1.HttpExceptionFilter());
};
exports.validationPipe = validationPipe;
const exceptionFilterPipe = (app) => {
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        stopAtFirstError: true,
        forbidNonWhitelisted: true,
        exceptionFactory: (errors) => new validation_exception_1.ValidationException(errors),
    }));
};
exports.exceptionFilterPipe = exceptionFilterPipe;
const getTokenFromHeader = (request) => {
    return request.headers?.authorization?.replace('Bearer ', '')?.trim() ?? '';
};
exports.getTokenFromHeader = getTokenFromHeader;


/***/ }),
/* 275 */
/***/ ((module) => {

module.exports = require("express-basic-auth");

/***/ }),
/* 276 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.HttpExceptionFilter = void 0;
const common_1 = __webpack_require__(3);
const typeorm_1 = __webpack_require__(13);
const validation_exception_1 = __webpack_require__(277);
let HttpExceptionFilter = class HttpExceptionFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        if (exception instanceof validation_exception_1.ValidationException) {
            const errors = exception.getResponse();
            const getFirstError = (error, parentPath = '') => {
                const currentPath = parentPath
                    ? `${parentPath}.${error.property}`
                    : error.property;
                if (error.constraints) {
                    return {
                        message: Object.values(error.constraints)[0],
                        path: currentPath,
                    };
                }
                if (error.children && error.children.length > 0) {
                    return getFirstError(error.children[0], currentPath);
                }
                return { message: null, path: null };
            };
            const result = errors.length > 0
                ? getFirstError(errors[0])
                : { message: 'Validation failed', path: null };
            const message = result.path
                ? `${result.path}: ${result.message}`
                : result.message || 'Validation failed';
            return response.status(common_1.HttpStatus.UNPROCESSABLE_ENTITY).json({
                isError: true,
                code: common_1.HttpStatus.UNPROCESSABLE_ENTITY,
                message,
                data: {},
            });
        }
        if (exception instanceof typeorm_1.EntityNotFoundError) {
            return response.status(common_1.HttpStatus.NOT_FOUND).json({
                isError: true,
                code: common_1.HttpStatus.NOT_FOUND,
                message: 'Resource not found',
                data: {},
            });
        }
        if (exception instanceof common_1.HttpException) {
            const status = exception.getStatus();
            const exceptionResponse = exception.getResponse();
            const message = typeof exceptionResponse === 'string'
                ? exceptionResponse
                : exceptionResponse.message || 'An error occurred';
            return response.status(status).json({
                isError: true,
                code: status,
                message,
                data: {},
            });
        }
        return response.status(common_1.HttpStatus.INTERNAL_SERVER_ERROR).json({
            isError: true,
            code: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
            message: exception.message || 'Internal server error',
            data: {},
        });
    }
};
exports.HttpExceptionFilter = HttpExceptionFilter;
exports.HttpExceptionFilter = HttpExceptionFilter = __decorate([
    (0, common_1.Catch)(common_1.HttpException, typeorm_1.EntityNotFoundError)
], HttpExceptionFilter);


/***/ }),
/* 277 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ValidationException = void 0;
const common_1 = __webpack_require__(3);
class ValidationException extends common_1.HttpException {
    constructor(message) {
        super(message, 422);
    }
}
exports.ValidationException = ValidationException;


/***/ }),
/* 278 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LoggingInterceptor = void 0;
const common_1 = __webpack_require__(3);
const rxjs_1 = __webpack_require__(144);
const operators_1 = __webpack_require__(279);
const fileLogger_1 = __webpack_require__(105);
const validation_exception_1 = __webpack_require__(277);
const utils_1 = __webpack_require__(280);
let LoggingInterceptor = class LoggingInterceptor {
    constructor(logger) {
        this.logger = logger;
        this.formatter = new utils_1.ValidationErrorFormatter();
    }
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const { method, url, body, headers } = request;
        const requestLog = `
    --- Incoming Request ---
    Timestamp: ${new Date().toISOString()}
    Method: ${method}
    URL: ${url}
    Body: ${JSON.stringify(body, null, 2)}
    Headers: ${JSON.stringify(headers, null, 2)}
    -------------------------
    `;
        this.logger.log(requestLog);
        const now = Date.now();
        return next.handle().pipe((0, operators_1.tap)((response) => {
            const responseTime = `${Date.now() - now}ms`;
            const responseLog = `
        --- Outgoing Response ---
        Timestamp: ${new Date().toISOString()}
        Method: ${method}
        URL: ${url}
        Response Time: ${responseTime}
        Response: ${JSON.stringify(response, null, 2)}
        --------------------------
        `;
            this.logger.log(responseLog);
        }), (0, rxjs_1.catchError)((error) => {
            const responseTime = `${Date.now() - now}ms`;
            let errorMessage = error.message;
            let validationErrors = [];
            if (error instanceof validation_exception_1.ValidationException) {
                const response = error.getResponse();
                if (Array.isArray(response)) {
                    validationErrors = this.formatter.formatToStrings(response);
                    errorMessage = validationErrors.join('; ') || 'Validation failed';
                }
            }
            const errorLog = `
        --- Error Response ---
        Timestamp: ${new Date().toISOString()}
        Method: ${method}
        URL: ${url}
        Response Time: ${responseTime}
        Error: ${JSON.stringify({
                status: error.status || 500,
                message: errorMessage,
                validationErrors: validationErrors.length > 0 ? validationErrors : undefined,
                stack: error.stack,
            }, null, 2)}
        --------------------------
        `;
            this.logger.error(errorLog, 'LoggingInterceptor');
            return (0, rxjs_1.throwError)(() => error);
        }));
    }
};
exports.LoggingInterceptor = LoggingInterceptor;
exports.LoggingInterceptor = LoggingInterceptor = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof fileLogger_1.FileLogger !== "undefined" && fileLogger_1.FileLogger) === "function" ? _a : Object])
], LoggingInterceptor);


/***/ }),
/* 279 */
/***/ ((module) => {

module.exports = require("rxjs/operators");

/***/ }),
/* 280 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(281), exports);
__exportStar(__webpack_require__(284), exports);


/***/ }),
/* 281 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ValidationErrorFormatter = void 0;
const constants_1 = __webpack_require__(282);
class ValidationErrorFormatter {
    constructor(options = {}) {
        this.identifierField = options.identifierField;
    }
    detectIdentifier(value) {
        if (!value || typeof value !== 'object') {
            return null;
        }
        if (this.identifierField) {
            const fieldValue = value[this.identifierField];
            if (['string', 'number'].includes(typeof fieldValue)) {
                return { field: this.identifierField, value: fieldValue };
            }
            return null;
        }
        for (const field of constants_1.IDENTIFIER_FIELDS) {
            if (value[field] && ['string', 'number'].includes(typeof value[field])) {
                return { field, value: value[field] };
            }
        }
        return null;
    }
    formatToObjects(errors, parentPath = '') {
        const formattedErrors = [];
        for (const error of errors) {
            const propertyPath = parentPath
                ? `${parentPath}.${error.property}`
                : error.property;
            if (error.constraints) {
                const messages = Object.values(error.constraints);
                for (const message of messages) {
                    formattedErrors.push({
                        field: propertyPath,
                        message: message,
                    });
                }
            }
            if (error.children && error.children.length > 0) {
                if (error.property === 'data') {
                    for (const childError of error.children) {
                        const index = Number(childError.property);
                        if (!isNaN(index)) {
                            if (childError.children && childError.children.length > 0) {
                                const identifier = this.detectIdentifier(childError.value);
                                const nestedErrors = this.formatArrayItemToObjects(childError.children, index, identifier);
                                formattedErrors.push(...nestedErrors);
                            }
                            if (childError.constraints) {
                                const messages = Object.values(childError.constraints);
                                for (const message of messages) {
                                    formattedErrors.push({
                                        field: `data[${index}]`,
                                        message: message,
                                        index: index,
                                    });
                                }
                            }
                        }
                    }
                }
                else {
                    const nestedErrors = this.formatToObjects(error.children, propertyPath);
                    formattedErrors.push(...nestedErrors);
                }
            }
        }
        return formattedErrors;
    }
    formatArrayItemToObjects(errors, index, identifier) {
        const formattedErrors = [];
        for (const error of errors) {
            if (error.constraints) {
                const messages = Object.values(error.constraints);
                for (const message of messages) {
                    const formattedError = {
                        field: `data[${index}].${error.property}`,
                        message: message,
                        index: index,
                    };
                    if (identifier) {
                        formattedError.identifier = identifier.value;
                    }
                    formattedErrors.push(formattedError);
                }
            }
            if (error.children && error.children.length > 0) {
                const nestedErrors = this.formatArrayItemToObjects(error.children, index, identifier);
                formattedErrors.push(...nestedErrors);
            }
        }
        return formattedErrors;
    }
    formatToStrings(errors, parentPath = '') {
        const messages = [];
        for (const error of errors) {
            const propertyPath = parentPath
                ? `${parentPath}.${error.property}`
                : error.property;
            if (error.constraints) {
                const constraintMessages = Object.values(error.constraints);
                for (const msg of constraintMessages) {
                    messages.push(`${propertyPath}: ${msg}`);
                }
            }
            if (error.children && error.children.length > 0) {
                if (error.property === 'data') {
                    for (const childError of error.children) {
                        const index = Number(childError.property);
                        if (!isNaN(index)) {
                            if (childError.children && childError.children.length > 0) {
                                const identifier = this.detectIdentifier(childError.value);
                                const nestedMessages = this.formatArrayItemToStrings(childError.children, index, identifier);
                                messages.push(...nestedMessages);
                            }
                            if (childError.constraints) {
                                const constraintMessages = Object.values(childError.constraints);
                                for (const msg of constraintMessages) {
                                    messages.push(`data[${index}]: ${msg}`);
                                }
                            }
                        }
                    }
                }
                else {
                    const nestedMessages = this.formatToStrings(error.children, propertyPath);
                    messages.push(...nestedMessages);
                }
            }
        }
        return messages;
    }
    formatArrayItemToStrings(errors, index, identifier) {
        const messages = [];
        for (const error of errors) {
            if (error.constraints) {
                const constraintMessages = Object.values(error.constraints);
                for (const msg of constraintMessages) {
                    const prefix = identifier
                        ? `[${identifier.field}: ${identifier.value}]`
                        : `[index: ${index}]`;
                    messages.push(`${prefix} data[${index}].${error.property}: ${msg}`);
                }
            }
            if (error.children && error.children.length > 0) {
                const nestedMessages = this.formatArrayItemToStrings(error.children, index, identifier);
                messages.push(...nestedMessages);
            }
        }
        return messages;
    }
    buildErrorMessage(errors) {
        if (errors.length === 0) {
            return 'Validation failed';
        }
        const errorMessages = errors.map((err) => {
            if (err.identifier) {
                const identifierField = this.identifierField || 'identifier';
                console.log(' identifierField===>', identifierField);
                return `[${identifierField}: ${err.identifier}] ${err.field}: ${err.message}`;
            }
            else if (err.index !== undefined) {
                return `[data index: ${err.index}] ${err.field}: ${err.message}`;
            }
            return `${err.field}: ${err.message}`;
        });
        return errorMessages.join('; ');
    }
}
exports.ValidationErrorFormatter = ValidationErrorFormatter;


/***/ }),
/* 282 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(283), exports);


/***/ }),
/* 283 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IDENTIFIER_FIELDS = void 0;
exports.IDENTIFIER_FIELDS = [
    'CMP_CODE',
    'ITM_CODE',
    'LOT_NMBR',
    'IHD_CODE',
    'IGP_CODE',
    'HSN_CODE',
    'DEG_CODE',
    'EFF_DATE',
    'ADR_CODE',
    'GRP_CODE',
    'LED_CODE',
    'SUB_GRAD',
    'PAY_CODE',
];


/***/ }),
/* 284 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.getSyncDtoFieldNames = getSyncDtoFieldNames;
exports.buildColumnToFieldMapFromSyncDto = buildColumnToFieldMapFromSyncDto;
exports.getSyncErrorMessage = getSyncErrorMessage;
exports.parseBulkUpsertError = parseBulkUpsertError;
exports.buildSyncErrorResponse = buildSyncErrorResponse;
const class_validator_1 = __webpack_require__(129);
const typeorm_1 = __webpack_require__(13);
const validation_error_util_1 = __webpack_require__(281);
function getSyncDtoFieldNames(itemDataDtoClass) {
    const metadatas = (0, class_validator_1.getMetadataStorage)().getTargetValidationMetadatas(itemDataDtoClass, '', false, false);
    return [...new Set(metadatas.map((metadata) => metadata.propertyName))];
}
function buildColumnToFieldMapFromSyncDto(itemDataDtoClass, options) {
    const map = {};
    for (const field of getSyncDtoFieldNames(itemDataDtoClass)) {
        map[field] = field;
    }
    map.ID = options.identifierField;
    map.MNF_CODE = options.manufacturerField ?? 'cloud_code';
    return map;
}
function getSyncErrorMessage(error) {
    if (error instanceof typeorm_1.QueryFailedError) {
        const driverError = error.driverError;
        return (driverError?.sqlMessage || error.message || 'Database operation failed');
    }
    if (error instanceof Error) {
        return error.message;
    }
    return 'An unexpected error occurred';
}
function parseBulkUpsertError(error, options) {
    const message = getSyncErrorMessage(error);
    const rowMatch = message.match(/at row (\d+)/i);
    const columnMatch = message.match(/column '([^']+)'/i);
    const mysqlRow = rowMatch ? parseInt(rowMatch[1], 10) : undefined;
    const index = mysqlRow !== undefined && mysqlRow > 0 ? mysqlRow - 1 : undefined;
    const columnToFieldMap = options.columnToFieldMap ??
        (options.itemDataDtoClass
            ? buildColumnToFieldMapFromSyncDto(options.itemDataDtoClass, options)
            : undefined);
    const apiField = columnMatch?.[1] && columnToFieldMap?.[columnMatch[1]]
        ? columnToFieldMap[columnMatch[1]]
        : columnMatch?.[1];
    const field = index !== undefined && apiField
        ? `data[${index}].${apiField}`
        : index !== undefined
            ? `data[${index}]`
            : 'sync';
    const identifier = index !== undefined && options.getIdentifier
        ? options.getIdentifier(index)
        : undefined;
    return [
        {
            field,
            message,
            ...(index !== undefined ? { index } : {}),
            ...(identifier ? { identifier } : {}),
        },
    ];
}
function buildSyncErrorResponse(errors, identifierField) {
    const formatter = new validation_error_util_1.ValidationErrorFormatter(identifierField ? { identifierField } : {});
    return {
        status: 0,
        data: '',
        error: formatter.buildErrorMessage(errors),
        errors,
    };
}


/***/ })
/******/ 	]);
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(1);
const dealer_module_1 = __webpack_require__(2);
const config_1 = __webpack_require__(9);
const common_1 = __webpack_require__(3);
const fileLogger_1 = __webpack_require__(105);
const utility_1 = __webpack_require__(274);
const loggingInterceptor_1 = __webpack_require__(278);
async function bootstrap() {
    const app = await core_1.NestFactory.create(dealer_module_1.DealerModule);
    const config = app.get(config_1.ConfigService);
    const appName = config.get('name');
    const logger = app.get(fileLogger_1.FileLogger);
    (0, utility_1.cors)(app);
    (0, utility_1.helmet)(app);
    (0, utility_1.validationPipe)(app);
    (0, utility_1.exceptionFilterPipe)(app);
    app.useGlobalInterceptors(new loggingInterceptor_1.LoggingInterceptor(logger));
    (0, utility_1.swagger)({
        app,
        title: `${appName} Dealer Apis`,
        description: `this swagger will contain all the Dealer ${config.get('name')} apis`,
        version: '0.1',
        path: 'docs',
        mode: config.getOrThrow('mode'),
        servers: Object.values(config.getOrThrow('apps.dealer.swagger.servers')),
        credentials: {
            [config.getOrThrow('apps.dealer.swagger.username')]: config.getOrThrow('apps.dealer.swagger.password'),
        },
    });
    await app.listen(config.get('apps.dealer.port'), () => {
        console.log(`${config.get('name')} Dealer server is running on port ${config.get('apps.dealer.port')}`);
    });
    return app;
}
bootstrap()
    .then(async (app) => {
    const logger = new common_1.Logger('Main');
    const config = app.get(config_1.ConfigService);
    logger.log(`${config.get('name')} Dealer Apis running on ` + (await app.getUrl()), 'Main.ts');
})
    .catch((error) => {
    console.error(error);
    process.exit(1);
});

})();

/******/ })()
;