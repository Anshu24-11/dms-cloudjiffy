/******/ (() => {
  // webpackBootstrap
  /******/ 'use strict';
  /******/ var __webpack_modules__ = [
    ,
    /* 0 */ /* 1 */
    /***/ (module) => {
      module.exports = require('@nestjs/core');

      /***/
    },
    /* 2 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.AdminModule = void 0;
      const common_1 = __webpack_require__(3);
      const configuration_module_1 = __webpack_require__(4);
      const database_module_1 = __webpack_require__(23);
      const repository_module_1 = __webpack_require__(25);
      const logger_1 = __webpack_require__(104);
      const fileLogger_module_1 = __webpack_require__(105);
      const filter_lists_1 = __webpack_require__(109);
      const manufacturer_module_1 = __webpack_require__(124);
      const dealer_module_1 = __webpack_require__(159);
      const subscription_module_1 = __webpack_require__(178);
      const dashboard_module_1 = __webpack_require__(194);
      const whatsapp_module_1 = __webpack_require__(203);
      let AdminModule = class AdminModule {};
      exports.AdminModule = AdminModule;
      exports.AdminModule = AdminModule = __decorate(
        [
          (0, common_1.Module)({
            imports: [
              configuration_module_1.ConfigurationModule,
              database_module_1.DatabaseModule,
              repository_module_1.RepositoryModule,
              fileLogger_module_1.LoggerModule,
              whatsapp_module_1.WhatsAppModule,
              filter_lists_1.FilterListsModule,
              manufacturer_module_1.ManufacturerModule,
              dealer_module_1.DealerModule,
              subscription_module_1.SubscriptionModule,
              dashboard_module_1.DashboardModule,
            ],
            controllers: [],
            providers: [logger_1.Logger],
          }),
        ],
        AdminModule,
      );

      /***/
    },
    /* 3 */
    /***/ (module) => {
      module.exports = require('@nestjs/common');

      /***/
    },
    /* 4 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ConfigurationModule = void 0;
      const common_1 = __webpack_require__(3);
      const config_1 = __webpack_require__(5);
      const configuration_1 = __webpack_require__(6);
      let ConfigurationModule = class ConfigurationModule {};
      exports.ConfigurationModule = ConfigurationModule;
      exports.ConfigurationModule = ConfigurationModule = __decorate(
        [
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
          }),
        ],
        ConfigurationModule,
      );

      /***/
    },
    /* 5 */
    /***/ (module) => {
      module.exports = require('@nestjs/config');

      /***/
    },
    /* 6 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __setModuleDefault =
        (this && this.__setModuleDefault) ||
        (Object.create
          ? function (o, v) {
              Object.defineProperty(o, 'default', {
                enumerable: true,
                value: v,
              });
            }
          : function (o, v) {
              o['default'] = v;
            });
      var __importStar =
        (this && this.__importStar) ||
        (function () {
          var ownKeys = function (o) {
            ownKeys =
              Object.getOwnPropertyNames ||
              function (o) {
                var ar = [];
                for (var k in o)
                  if (Object.prototype.hasOwnProperty.call(o, k))
                    ar[ar.length] = k;
                return ar;
              };
            return ownKeys(o);
          };
          return function (mod) {
            if (mod && mod.__esModule) return mod;
            var result = {};
            if (mod != null)
              for (var k = ownKeys(mod), i = 0; i < k.length; i++)
                if (k[i] !== 'default') __createBinding(result, mod, k[i]);
            __setModuleDefault(result, mod);
            return result;
          };
        })();
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.configuration = void 0;
      const enum_1 = __webpack_require__(7);
      const process = __importStar(__webpack_require__(22));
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
                    url: process.env.APP_MANUFACTURER_SWAGGER_DEVELOPMENT_URL,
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
            expiryMinutes: parseInt(
              process.env.PASSWORD_RESET_EXPIRY_MINUTES ?? '15',
            ),
            manufacturerFrontendUrl:
              process.env.PASSWORD_RESET_MANUFACTURER_FRONTEND_URL ?? '',
            dealerFrontendUrl:
              process.env.PASSWORD_RESET_DEALER_FRONTEND_URL ?? '',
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
              downloadUrlTtlSeconds: parseInt(
                process.env.AWS_S3_DOWNLOAD_URL_TTL_SECONDS ?? '900',
              ),
            },
          },
        };
      };
      exports.configuration = configuration;

      /***/
    },
    /* 7 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(8), exports);
      __exportStar(__webpack_require__(9), exports);
      __exportStar(__webpack_require__(10), exports);
      __exportStar(__webpack_require__(11), exports);
      __exportStar(__webpack_require__(12), exports);
      __exportStar(__webpack_require__(13), exports);
      __exportStar(__webpack_require__(14), exports);
      __exportStar(__webpack_require__(15), exports);
      __exportStar(__webpack_require__(16), exports);
      __exportStar(__webpack_require__(17), exports);
      __exportStar(__webpack_require__(18), exports);
      __exportStar(__webpack_require__(19), exports);
      __exportStar(__webpack_require__(20), exports);
      __exportStar(__webpack_require__(21), exports);

      /***/
    },
    /* 8 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.EnvironmentEnum = void 0;
      var EnvironmentEnum;
      (function (EnvironmentEnum) {
        EnvironmentEnum['Development'] = 'development';
        EnvironmentEnum['Staging'] = 'staging';
        EnvironmentEnum['Producation'] = 'producation';
      })(EnvironmentEnum || (exports.EnvironmentEnum = EnvironmentEnum = {}));

      /***/
    },
    /* 9 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SubscriptionTypeEnum = void 0;
      var SubscriptionTypeEnum;
      (function (SubscriptionTypeEnum) {
        SubscriptionTypeEnum['YEARLY'] = 'yearly';
        SubscriptionTypeEnum['HALF_YEARLY'] = 'half yearly';
        SubscriptionTypeEnum['QUARTERLY'] = 'quarterly';
        SubscriptionTypeEnum['MONTHLY'] = 'monthly';
      })(
        SubscriptionTypeEnum ||
          (exports.SubscriptionTypeEnum = SubscriptionTypeEnum = {}),
      );

      /***/
    },
    /* 10 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DealerStatusEnum = void 0;
      var DealerStatusEnum;
      (function (DealerStatusEnum) {
        DealerStatusEnum['PENDING'] = 'pending';
        DealerStatusEnum['APPROVED'] = 'approved';
        DealerStatusEnum['REJECTED'] = 'rejected';
        DealerStatusEnum['BLACKLISTED'] = 'blacklisted';
      })(
        DealerStatusEnum || (exports.DealerStatusEnum = DealerStatusEnum = {}),
      );

      /***/
    },
    /* 11 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.BillingPartyApprovalStatus = void 0;
      var BillingPartyApprovalStatus;
      (function (BillingPartyApprovalStatus) {
        BillingPartyApprovalStatus['PENDING'] = 'pending';
        BillingPartyApprovalStatus['APPROVED'] = 'approved';
        BillingPartyApprovalStatus['REJECTED'] = 'rejected';
      })(
        BillingPartyApprovalStatus ||
          (exports.BillingPartyApprovalStatus = BillingPartyApprovalStatus =
            {}),
      );

      /***/
    },
    /* 12 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.RoleEnum = void 0;
      var RoleEnum;
      (function (RoleEnum) {
        RoleEnum['Manufacturer'] = 'MANUFACTURER';
        RoleEnum['Dealer'] = 'DEALER';
      })(RoleEnum || (exports.RoleEnum = RoleEnum = {}));

      /***/
    },
    /* 13 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ComplaintStatusEnum = void 0;
      var ComplaintStatusEnum;
      (function (ComplaintStatusEnum) {
        ComplaintStatusEnum['PENDING'] = 'pending';
        ComplaintStatusEnum['OPEN'] = 'open';
        ComplaintStatusEnum['CLOSE'] = 'close';
      })(
        ComplaintStatusEnum ||
          (exports.ComplaintStatusEnum = ComplaintStatusEnum = {}),
      );

      /***/
    },
    /* 14 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DocumentTypeEnum = void 0;
      var DocumentTypeEnum;
      (function (DocumentTypeEnum) {
        DocumentTypeEnum['SALES_INVOICE'] = 'sales_invoice';
        DocumentTypeEnum['SALES_RETURN'] = 'sales_return';
        DocumentTypeEnum['CREDIT_NOTE'] = 'credit_note';
        DocumentTypeEnum['DEBIT_NOTE'] = 'debit_note';
      })(
        DocumentTypeEnum || (exports.DocumentTypeEnum = DocumentTypeEnum = {}),
      );

      /***/
    },
    /* 15 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DealerOrderStatusEnum = void 0;
      var DealerOrderStatusEnum;
      (function (DealerOrderStatusEnum) {
        DealerOrderStatusEnum['HOLD'] = 'H';
        DealerOrderStatusEnum['PENDING'] = 'P';
        DealerOrderStatusEnum['APPROVED'] = 'A';
        DealerOrderStatusEnum['REJECTED'] = 'R';
      })(
        DealerOrderStatusEnum ||
          (exports.DealerOrderStatusEnum = DealerOrderStatusEnum = {}),
      );

      /***/
    },
    /* 16 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SortOrder = void 0;
      var SortOrder;
      (function (SortOrder) {
        SortOrder['ASC'] = 'ASC';
        SortOrder['DESC'] = 'DESC';
      })(SortOrder || (exports.SortOrder = SortOrder = {}));

      /***/
    },
    /* 17 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SyncRemarks = void 0;
      var SyncRemarks;
      (function (SyncRemarks) {
        SyncRemarks['UPLOAD'] = 'UPLOAD';
        SyncRemarks['GET'] = 'GET';
        SyncRemarks['DELETE'] = 'DELETE';
        SyncRemarks['EDIT'] = 'EDIT';
      })(SyncRemarks || (exports.SyncRemarks = SyncRemarks = {}));

      /***/
    },
    /* 18 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SyncStatus = void 0;
      var SyncStatus;
      (function (SyncStatus) {
        SyncStatus['SUCCESS'] = 'success';
        SyncStatus['FAILURE'] = 'failure';
      })(SyncStatus || (exports.SyncStatus = SyncStatus = {}));

      /***/
    },
    /* 19 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SyncTable = void 0;
      var SyncTable;
      (function (SyncTable) {
        SyncTable['COMPANY_MASTER'] = 'CMP_MAST';
        SyncTable['DESIGN_MASTER'] = 'DEG_MAST';
        SyncTable['DOCUMENT_PRINT'] = 'DOC_PRINT';
        SyncTable['GRADE_MASTER'] = 'GRD_MAST';
        SyncTable['ITEM_MASTER'] = 'ITM_MAST';
        SyncTable['ITEM_HEAD'] = 'ITM_MHED';
        SyncTable['ITEM_GROUP'] = 'ITM_GRUP';
        SyncTable['HSN_MASTER'] = 'HSN_MAST';
        SyncTable['LED_MASTER'] = 'LED_MAST';
        SyncTable['LOT_MASTER'] = 'LOT_MAST';
        SyncTable['OUTSTANDING_REPORT'] = 'RPT_OS';
        SyncTable['PARTY'] = 'REF_ADDR';
        SyncTable['PARTY_GROUP'] = 'REF_GRUP';
        SyncTable['PARTY_MAPPING'] = 'MAP_LDAD';
        SyncTable['PAYMENT_TERM'] = 'PAY_TERM';
        SyncTable['SUB_GRADE'] = 'SUB_GRAD';
        SyncTable['PRICE_LIST'] = 'PRC_LIST';
        SyncTable['DELIVERY_ORDER'] = 'DLR_SCHT';
        SyncTable['DEALER_ORDER'] = 'DLR_ORDR';
      })(SyncTable || (exports.SyncTable = SyncTable = {}));

      /***/
    },
    /* 20 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DeliveryOrderStatusEnum = void 0;
      var DeliveryOrderStatusEnum;
      (function (DeliveryOrderStatusEnum) {
        DeliveryOrderStatusEnum['HOLD'] = 'H';
        DeliveryOrderStatusEnum['PENDING'] = 'P';
        DeliveryOrderStatusEnum['APPROVED'] = 'A';
        DeliveryOrderStatusEnum['REJECTED'] = 'R';
      })(
        DeliveryOrderStatusEnum ||
          (exports.DeliveryOrderStatusEnum = DeliveryOrderStatusEnum = {}),
      );

      /***/
    },
    /* 21 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.WhatsAppParameterType =
        exports.WhatsAppComponentType =
        exports.WhatsAppTemplateName =
          void 0;
      var WhatsAppTemplateName;
      (function (WhatsAppTemplateName) {
        WhatsAppTemplateName['SUBSCRIPTION_ACTIVATED'] =
          'subscription_activated';
        WhatsAppTemplateName['DMS_ACCOUNT_APPROVED'] = 'dms_account_approved';
        WhatsAppTemplateName['DMS_ACCOUNT_REJECTED'] = 'dms_account_rejected';
        WhatsAppTemplateName['DMS_PRICE_LIST_UPLOAD'] =
          'dms_price_list_updated';
        WhatsAppTemplateName['DMS_NEW_DOCUMENTS_UPLOADED'] =
          'dms_new_documents_uploaded';
        WhatsAppTemplateName['DMS_COMPLAINT_CREATED'] = 'dms_complaint_created';
        WhatsAppTemplateName['DMS_SUBSCRIPTION_ALLOTTED'] =
          'dms_subscription_allotted';
        WhatsAppTemplateName['DMS_COMPLAINT_STATUS_UPDATED'] =
          'dms_complaint_status_updated';
        WhatsAppTemplateName['DMS_DELIVERY_ORDER_CREATED'] =
          'dms_delivery_order_created';
        WhatsAppTemplateName['DMS_COMPLAINT_ACTION_UPDATED'] =
          'dms_complaint_action_updated';
      })(
        WhatsAppTemplateName ||
          (exports.WhatsAppTemplateName = WhatsAppTemplateName = {}),
      );
      var WhatsAppComponentType;
      (function (WhatsAppComponentType) {
        WhatsAppComponentType['BODY'] = 'body';
      })(
        WhatsAppComponentType ||
          (exports.WhatsAppComponentType = WhatsAppComponentType = {}),
      );
      var WhatsAppParameterType;
      (function (WhatsAppParameterType) {
        WhatsAppParameterType['TEXT'] = 'text';
      })(
        WhatsAppParameterType ||
          (exports.WhatsAppParameterType = WhatsAppParameterType = {}),
      );

      /***/
    },
    /* 22 */
    /***/ (module) => {
      module.exports = require('process');

      /***/
    },
    /* 23 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DatabaseModule = void 0;
      const common_1 = __webpack_require__(3);
      const typeorm_1 = __webpack_require__(24);
      const config_1 = __webpack_require__(5);
      const databaseFactory = (configService) => {
        return {
          ...configService.get('database'),
          autoLoadEntities: true,
        };
      };
      let DatabaseModule = class DatabaseModule {};
      exports.DatabaseModule = DatabaseModule;
      exports.DatabaseModule = DatabaseModule = __decorate(
        [
          (0, common_1.Module)({
            imports: [
              typeorm_1.TypeOrmModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: databaseFactory,
              }),
            ],
          }),
        ],
        DatabaseModule,
      );

      /***/
    },
    /* 24 */
    /***/ (module) => {
      module.exports = require('@nestjs/typeorm');

      /***/
    },
    /* 25 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.RepositoryModule = void 0;
      const common_1 = __webpack_require__(3);
      const typeorm_1 = __webpack_require__(24);
      const entities_1 = __webpack_require__(26);
      const repository_1 = __webpack_require__(70);
      let RepositoryModule = class RepositoryModule {};
      exports.RepositoryModule = RepositoryModule;
      exports.RepositoryModule = RepositoryModule = __decorate(
        [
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
          }),
        ],
        RepositoryModule,
      );

      /***/
    },
    /* 26 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(27), exports);
      __exportStar(__webpack_require__(29), exports);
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

      /***/
    },
    /* 27 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ManufacturerEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      let ManufacturerEntity = class ManufacturerEntity {};
      exports.ManufacturerEntity = ManufacturerEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        ManufacturerEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_NAME',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ManufacturerEntity.prototype,
        'manufacturerName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GST_NMBR',
            type: 'varchar',
            length: 20,
            nullable: true,
            default: null,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_ADDR',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ManufacturerEntity.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_PHON',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ManufacturerEntity.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CP_NAME',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ManufacturerEntity.prototype,
        'contactPerson',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_WANO',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ManufacturerEntity.prototype,
        'whatsappNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_WANO_2',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'whatsappNumber2',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_WANO_3',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'whatsappNumber3',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_WANO_4',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'whatsappNumber4',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_WANO_5',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'whatsappNumber5',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_WANO_6',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'whatsappNumber6',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_WANO_7',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'whatsappNumber7',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_WANO_8',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'whatsappNumber8',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_WANO_9',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'whatsappNumber9',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_WANO_10',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'whatsappNumber10',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_EMID',
            type: 'varchar',
            unique: true,
          }),
          __metadata('design:type', String),
        ],
        ManufacturerEntity.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'MNF_PASS', type: 'varchar' }),
          __metadata('design:type', String),
        ],
        ManufacturerEntity.prototype,
        'password',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'OTP_CODE',
            type: 'char',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'otpCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'OTP_EXPR_AT',
            type: 'datetime',
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'otpExpiryAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_EMAIL_VRFD',
            type: 'boolean',
            default: false,
          }),
          __metadata('design:type', Boolean),
        ],
        ManufacturerEntity.prototype,
        'isEmailVerified',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_PASS_CHNGD',
            type: 'boolean',
            default: false,
          }),
          __metadata('design:type', Boolean),
        ],
        ManufacturerEntity.prototype,
        'isPasswordChanged',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'EML_OTP_CODE',
            type: 'char',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'emailOtpCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'EML_OTP_EXPR_AT',
            type: 'datetime',
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        ManufacturerEntity.prototype,
        'emailOtpExpiryAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_ACTIVE',
            type: 'boolean',
            default: true,
          }),
          __metadata('design:type', Boolean),
        ],
        ManufacturerEntity.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'SUBS_CODES',
            type: 'simple-array',
            nullable: true,
          }),
          __metadata('design:type', Array),
        ],
        ManufacturerEntity.prototype,
        'subscriptionsCodes',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_CODES',
            type: 'simple-array',
            nullable: true,
          }),
          __metadata('design:type', Array),
        ],
        ManufacturerEntity.prototype,
        'dealerCodes',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BLG_PRTY_IDS',
            type: 'simple-array',
            nullable: true,
          }),
          __metadata('design:type', Array),
        ],
        ManufacturerEntity.prototype,
        'billingPartyIds',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CREATED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ManufacturerEntity.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'UPDATED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ManufacturerEntity.prototype,
        'updatedBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        ManufacturerEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        ManufacturerEntity.prototype,
        'updatedAt',
        void 0,
      );
      exports.ManufacturerEntity = ManufacturerEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'MNUFCTR_MAST' })],
        ManufacturerEntity,
      );

      /***/
    },
    /* 28 */
    /***/ (module) => {
      module.exports = require('typeorm');

      /***/
    },
    /* 29 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f, _g, _h;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SubscriptionEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const enum_1 = __webpack_require__(7);
      const interface_1 = __webpack_require__(30);
      let SubscriptionEntity = class SubscriptionEntity {};
      exports.SubscriptionEntity = SubscriptionEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'SUBS_CODE',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        SubscriptionEntity.prototype,
        'subscriptionCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'MNF_CODE', type: 'varchar' }),
          __metadata('design:type', String),
        ],
        SubscriptionEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            {
              createForeignKeyConstraints: false,
            },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        SubscriptionEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ALLOW_DLRSNO',
            type: 'bigint',
            default: 0,
          }),
          __metadata('design:type', Number),
        ],
        SubscriptionEntity.prototype,
        'allowedDealersNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'SUBS_TYPE',
            type: 'enum',
            enum: enum_1.SubscriptionTypeEnum,
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof enum_1.SubscriptionTypeEnum !== 'undefined' &&
              enum_1.SubscriptionTypeEnum) === 'function'
              ? _b
              : Object,
          ),
        ],
        SubscriptionEntity.prototype,
        'subscriptionType',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'START_DATE', type: 'timestamp' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        SubscriptionEntity.prototype,
        'startDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'END_DATE', type: 'timestamp' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        SubscriptionEntity.prototype,
        'endDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'INVC_NMBR', type: 'varchar' }),
          __metadata('design:type', String),
        ],
        SubscriptionEntity.prototype,
        'invoiceNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'INVC_DATE', type: 'timestamp' }),
          __metadata(
            'design:type',
            typeof (_e = typeof Date !== 'undefined' && Date) === 'function'
              ? _e
              : Object,
          ),
        ],
        SubscriptionEntity.prototype,
        'invoiceDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'SUBS_PRMISN', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_f =
              typeof interface_1.SubscriptionPermissions !== 'undefined' &&
              interface_1.SubscriptionPermissions) === 'function'
              ? _f
              : Object,
          ),
        ],
        SubscriptionEntity.prototype,
        'subscriptionPermissions',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_ACTIVE',
            type: 'boolean',
            default: true,
          }),
          __metadata('design:type', Boolean),
        ],
        SubscriptionEntity.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_VERIFIED',
            type: 'boolean',
            default: false,
          }),
          __metadata('design:type', Boolean),
        ],
        SubscriptionEntity.prototype,
        'isVerified',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_CODES',
            type: 'simple-array',
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        SubscriptionEntity.prototype,
        'dealerCodes',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CREATED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        SubscriptionEntity.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'UPDATED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        SubscriptionEntity.prototype,
        'updatedBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_g = typeof Date !== 'undefined' && Date) === 'function'
              ? _g
              : Object,
          ),
        ],
        SubscriptionEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_h = typeof Date !== 'undefined' && Date) === 'function'
              ? _h
              : Object,
          ),
        ],
        SubscriptionEntity.prototype,
        'updatedAt',
        void 0,
      );
      exports.SubscriptionEntity = SubscriptionEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'SUBS_MAST' })],
        SubscriptionEntity,
      );

      /***/
    },
    /* 30 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(31), exports);
      __exportStar(__webpack_require__(32), exports);
      __exportStar(__webpack_require__(33), exports);
      __exportStar(__webpack_require__(34), exports);
      __exportStar(__webpack_require__(35), exports);
      __exportStar(__webpack_require__(36), exports);
      __exportStar(__webpack_require__(37), exports);
      __exportStar(__webpack_require__(38), exports);
      __exportStar(__webpack_require__(39), exports);

      /***/
    },
    /* 31 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });

      /***/
    },
    /* 32 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });

      /***/
    },
    /* 33 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });

      /***/
    },
    /* 34 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });

      /***/
    },
    /* 35 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });

      /***/
    },
    /* 36 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });

      /***/
    },
    /* 37 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });

      /***/
    },
    /* 38 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });

      /***/
    },
    /* 39 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });

      /***/
    },
    /* 40 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DealerEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      let DealerEntity = class DealerEntity {};
      exports.DealerEntity = DealerEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'DLR_CODE',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        DealerEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_NAME',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerEntity.prototype,
        'dealerName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GST_NMBR',
            type: 'varchar',
            length: 20,
            nullable: true,
            default: null,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_ADDR',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerEntity.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_PHON',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerEntity.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CP_NAME',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerEntity.prototype,
        'contactPerson',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_WANO',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerEntity.prototype,
        'whatsappNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_WANO_2',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'whatsappNumber2',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_WANO_3',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'whatsappNumber3',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_WANO_4',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'whatsappNumber4',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_WANO_5',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'whatsappNumber5',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_WANO_6',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'whatsappNumber6',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_WANO_7',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'whatsappNumber7',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_WANO_8',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'whatsappNumber8',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_WANO_9',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'whatsappNumber9',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_WANO_10',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'whatsappNumber10',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_EMID',
            type: 'varchar',
            unique: true,
          }),
          __metadata('design:type', String),
        ],
        DealerEntity.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'DLR_PASS', type: 'varchar' }),
          __metadata('design:type', String),
        ],
        DealerEntity.prototype,
        'password',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'OTP_CODE',
            type: 'char',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'otpCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'OTP_EXPR_AT',
            type: 'datetime',
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'otpExpiryAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_EMAIL_VRFD',
            type: 'boolean',
            default: false,
          }),
          __metadata('design:type', Boolean),
        ],
        DealerEntity.prototype,
        'isEmailVerified',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_PASS_CHNGD',
            type: 'boolean',
            default: false,
          }),
          __metadata('design:type', Boolean),
        ],
        DealerEntity.prototype,
        'isPasswordChanged',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'EML_OTP_CODE',
            type: 'char',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'emailOtpCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'EML_OTP_EXPR_AT',
            type: 'datetime',
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerEntity.prototype,
        'emailOtpExpiryAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_ACTIVE',
            type: 'boolean',
            default: false,
          }),
          __metadata('design:type', Boolean),
        ],
        DealerEntity.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODES',
            type: 'simple-array',
            nullable: true,
          }),
          __metadata('design:type', Array),
        ],
        DealerEntity.prototype,
        'manufacturerCodes',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BLG_PRTY_IDS',
            type: 'simple-array',
            nullable: true,
          }),
          __metadata('design:type', Array),
        ],
        DealerEntity.prototype,
        'billingPartyIds',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CREATED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerEntity.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'UPDATED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerEntity.prototype,
        'updatedBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        DealerEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        DealerEntity.prototype,
        'updatedAt',
        void 0,
      );
      exports.DealerEntity = DealerEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'DLR_MAST' })],
        DealerEntity,
      );

      /***/
    },
    /* 41 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.CompanyEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      let CompanyEntity = class CompanyEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.companyCode}`;
        }
      };
      exports.CompanyEntity = CompanyEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        CompanyEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        CompanyEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        CompanyEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_CODE',
            type: 'varchar',
            length: 6,
          }),
          __metadata('design:type', String),
        ],
        CompanyEntity.prototype,
        'companyCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_NAME',
            type: 'varchar',
            length: 150,
          }),
          __metadata('design:type', String),
        ],
        CompanyEntity.prototype,
        'companyName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'OFF_ADDR',
            type: 'varchar',
            length: 250,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        CompanyEntity.prototype,
        'officeAddress',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'FAC_ADDR',
            type: 'varchar',
            length: 250,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        CompanyEntity.prototype,
        'factoryAddress',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_VERS',
            type: 'varchar',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        CompanyEntity.prototype,
        'companyVersion',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BUS_CODE',
            type: 'varchar',
            length: 2,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        CompanyEntity.prototype,
        'businessCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'OFF_PHON',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        CompanyEntity.prototype,
        'officePhone',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GST_NMBR',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        CompanyEntity.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_EMID',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        CompanyEntity.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        CompanyEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        CompanyEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        CompanyEntity.prototype,
        'generateId',
        null,
      );
      exports.CompanyEntity = CompanyEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'CMP_MAST' })],
        CompanyEntity,
      );

      /***/
    },
    /* 42 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.BillingPartyEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const billing_party_request_approval_entity_1 = __webpack_require__(43);
      let BillingPartyEntity = class BillingPartyEntity {};
      exports.BillingPartyEntity = BillingPartyEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        BillingPartyEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_CODE',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PRTY_NAME',
            type: 'varchar',
            length: 150,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyEntity.prototype,
        'partyName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GST_NMBR',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        BillingPartyEntity.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PRTY_ADDR',
            type: 'varchar',
            length: 250,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyEntity.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PRTY_PHON',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyEntity.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PRTY_EMID',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyEntity.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_ACTIVE',
            type: 'boolean',
            default: true,
          }),
          __metadata('design:type', Boolean),
        ],
        BillingPartyEntity.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CREATED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyEntity.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'UPDATED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyEntity.prototype,
        'updatedBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_a = typeof Date !== 'undefined' && Date) === 'function'
              ? _a
              : Object,
          ),
        ],
        BillingPartyEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        BillingPartyEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.OneToMany)(
            () =>
              billing_party_request_approval_entity_1.BillingPartyRequestApprovalEntity,
            (approval) => approval.billingParty,
          ),
          __metadata('design:type', Array),
        ],
        BillingPartyEntity.prototype,
        'approvals',
        void 0,
      );
      exports.BillingPartyEntity = BillingPartyEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'BLG_PARTY_MAST' })],
        BillingPartyEntity,
      );

      /***/
    },
    /* 43 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f, _g;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.BillingPartyRequestApprovalEntity = void 0;
      const billing_party_approval_status_enum_1 = __webpack_require__(11);
      const typeorm_1 = __webpack_require__(28);
      const billing_party_entity_1 = __webpack_require__(42);
      const manufacturer_entity_1 = __webpack_require__(27);
      let BillingPartyRequestApprovalEntity = class BillingPartyRequestApprovalEntity {};
      exports.BillingPartyRequestApprovalEntity =
        BillingPartyRequestApprovalEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'BLG_PRTY_ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'billingPartyId',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_CODE',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'APRVL_STAT',
            type: 'enum',
            default:
              billing_party_approval_status_enum_1.BillingPartyApprovalStatus
                .PENDING,
            enum: billing_party_approval_status_enum_1.BillingPartyApprovalStatus,
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof billing_party_approval_status_enum_1.BillingPartyApprovalStatus !==
                'undefined' &&
              billing_party_approval_status_enum_1.BillingPartyApprovalStatus) ===
              'function'
              ? _a
              : Object,
          ),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'approvalStatus',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'REQ_REMARK',
            type: 'varchar',
            length: 500,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'requestRemark',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'RJCT_REASON',
            type: 'varchar',
            length: 500,
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'rejectionReason',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'APPROVED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'approvedBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'APPROVED_AT',
            type: 'datetime',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'approvedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'REJECTED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'rejectedBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'REJECTED_AT',
            type: 'datetime',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'rejectedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CREATED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'UPDATED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'updatedBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_e = typeof Date !== 'undefined' && Date) === 'function'
              ? _e
              : Object,
          ),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => billing_party_entity_1.BillingPartyEntity,
            (bp) => bp.approvals,
            {
              createForeignKeyConstraints: false,
            },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'BLG_PRTY_ID',
            referencedColumnName: 'id',
          }),
          __metadata(
            'design:type',
            typeof (_f =
              typeof billing_party_entity_1.BillingPartyEntity !==
                'undefined' && billing_party_entity_1.BillingPartyEntity) ===
              'function'
              ? _f
              : Object,
          ),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'billingParty',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_g =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _g
              : Object,
          ),
        ],
        BillingPartyRequestApprovalEntity.prototype,
        'manufacturer',
        void 0,
      );
      exports.BillingPartyRequestApprovalEntity =
        BillingPartyRequestApprovalEntity = __decorate(
          [(0, typeorm_1.Entity)({ name: 'BLG_PRTY_REQ_APRVL' })],
          BillingPartyRequestApprovalEntity,
        );

      /***/
    },
    /* 44 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a,
        _b,
        _c,
        _d,
        _e,
        _f,
        _g,
        _h,
        _j,
        _k,
        _l,
        _m,
        _o,
        _p,
        _q,
        _r,
        _s,
        _t,
        _u,
        _v,
        _w,
        _x;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.OrderConfigEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const interface_1 = __webpack_require__(30);
      let OrderConfigEntity = class OrderConfigEntity {};
      exports.OrderConfigEntity = OrderConfigEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        OrderConfigEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'COMPANY', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _a
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'company',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ORDER_REF_NO', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _b
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'orderRefNo',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'PARTY_GROUP', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_c =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _c
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'partyGroup',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'PARTY', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_d =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _d
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'party',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ADDRESS', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_e =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _e
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ITEM_NAME', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_f =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _f
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'itemName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'LOT_NO', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_g =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _g
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'lotNo',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'GRADE', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_h =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _h
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'grade',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'SUB_GRADE', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_j =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _j
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'subGrade',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'PIECES_BOX', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_k =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _k
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'pieceBox',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'QUANTITY', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_l =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _l
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'quantity',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'COPS_CHEESE', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_m =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _m
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'copsCheese',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'RATE', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_o =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _o
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'rate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'REMARK', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_p =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _p
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'remark',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'DESIGN', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_q =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _q
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'design',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'COLOUR', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_r =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _r
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'colour',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'SHADE', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_s =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _s
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'shade',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ENDS', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_t =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _t
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'ends',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'WIDTH', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_u =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _u
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'width',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'LENGTH', type: 'json' }),
          __metadata(
            'design:type',
            typeof (_v =
              typeof interface_1.OrderConfigField !== 'undefined' &&
              interface_1.OrderConfigField) === 'function'
              ? _v
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'length',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CREATED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OrderConfigEntity.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'UPDATED_BY',
            type: 'varchar',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OrderConfigEntity.prototype,
        'updatedBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_w = typeof Date !== 'undefined' && Date) === 'function'
              ? _w
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_x = typeof Date !== 'undefined' && Date) === 'function'
              ? _x
              : Object,
          ),
        ],
        OrderConfigEntity.prototype,
        'updatedAt',
        void 0,
      );
      exports.OrderConfigEntity = OrderConfigEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'ORDR_CONFIG' })],
        OrderConfigEntity,
      );

      /***/
    },
    /* 45 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.HsnEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      let HsnEntity = class HsnEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.hsnCode}`;
        }
      };
      exports.HsnEntity = HsnEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 21,
          }),
          __metadata('design:type', String),
        ],
        HsnEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        HsnEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        HsnEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'HSN_CODE', type: 'char', length: 10 }),
          __metadata('design:type', String),
        ],
        HsnEntity.prototype,
        'hsnCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'HSN_DESC',
            type: 'varchar',
            length: 200,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        HsnEntity.prototype,
        'hsnDescription',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GST_RATE',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        HsnEntity.prototype,
        'gstRate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'HSN_TYPE',
            type: 'char',
            length: 1,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        HsnEntity.prototype,
        'hsnType',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GST_RAT1',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        HsnEntity.prototype,
        'gstRate1',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GST_CESS',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        HsnEntity.prototype,
        'gstCess',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        HsnEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        HsnEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        HsnEntity.prototype,
        'generateId',
        null,
      );
      exports.HsnEntity = HsnEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'HSN_MAST' })],
        HsnEntity,
      );

      /***/
    },
    /* 46 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ItemHeadEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      let ItemHeadEntity = class ItemHeadEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.itemHeadCode}`;
        }
      };
      exports.ItemHeadEntity = ItemHeadEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        ItemHeadEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        ItemHeadEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        ItemHeadEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'IHD_CODE', type: 'char', length: 5 }),
          __metadata('design:type', String),
        ],
        ItemHeadEntity.prototype,
        'itemHeadCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IHD_NAME',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        ItemHeadEntity.prototype,
        'itemHeadName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        ItemHeadEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        ItemHeadEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        ItemHeadEntity.prototype,
        'generateId',
        null,
      );
      exports.ItemHeadEntity = ItemHeadEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'ITM_MHED' })],
        ItemHeadEntity,
      );

      /***/
    },
    /* 47 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ItemGroupEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const item_head_entity_1 = __webpack_require__(46);
      let ItemGroupEntity = class ItemGroupEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.itemGroupCode}`;
        }
      };
      exports.ItemGroupEntity = ItemGroupEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        ItemGroupEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        ItemGroupEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        ItemGroupEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'IGP_CODE', type: 'char', length: 5 }),
          __metadata('design:type', String),
        ],
        ItemGroupEntity.prototype,
        'itemGroupCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IGP_NAME',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        ItemGroupEntity.prototype,
        'itemGroupName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'IHD_CODE', type: 'char', length: 5 }),
          __metadata('design:type', String),
        ],
        ItemGroupEntity.prototype,
        'itemHeadCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => item_head_entity_1.ItemHeadEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'IHD_CODE',
            referencedColumnName: 'itemHeadCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof item_head_entity_1.ItemHeadEntity !== 'undefined' &&
              item_head_entity_1.ItemHeadEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        ItemGroupEntity.prototype,
        'itemHead',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        ItemGroupEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        ItemGroupEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        ItemGroupEntity.prototype,
        'generateId',
        null,
      );
      exports.ItemGroupEntity = ItemGroupEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'ITM_GRUP' })],
        ItemGroupEntity,
      );

      /***/
    },
    /* 48 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ItemEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const item_group_entity_1 = __webpack_require__(47);
      const item_head_entity_1 = __webpack_require__(46);
      const hsn_entity_1 = __webpack_require__(45);
      let ItemEntity = class ItemEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.itemCode}`;
        }
      };
      exports.ItemEntity = ItemEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        ItemEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        ItemEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        ItemEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ITM_CODE', type: 'char', length: 5 }),
          __metadata('design:type', String),
        ],
        ItemEntity.prototype,
        'itemCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_NAME',
            type: 'varchar',
            length: 255,
          }),
          __metadata('design:type', String),
        ],
        ItemEntity.prototype,
        'itemName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'IGP_CODE', type: 'char', length: 5 }),
          __metadata('design:type', String),
        ],
        ItemEntity.prototype,
        'itemGroupCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => item_group_entity_1.ItemGroupEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'IGP_CODE',
            referencedColumnName: 'itemGroupCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof item_group_entity_1.ItemGroupEntity !== 'undefined' &&
              item_group_entity_1.ItemGroupEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        ItemEntity.prototype,
        'itemGroup',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'IHD_CODE', type: 'char', length: 5 }),
          __metadata('design:type', String),
        ],
        ItemEntity.prototype,
        'itemHeadCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => item_head_entity_1.ItemHeadEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'IHD_CODE',
            referencedColumnName: 'itemHeadCode',
          }),
          __metadata(
            'design:type',
            typeof (_c =
              typeof item_head_entity_1.ItemHeadEntity !== 'undefined' &&
              item_head_entity_1.ItemHeadEntity) === 'function'
              ? _c
              : Object,
          ),
        ],
        ItemEntity.prototype,
        'itemHead',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'HSN_CODE',
            type: 'char',
            length: 10,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ItemEntity.prototype,
        'hsnCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => hsn_entity_1.HsnEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'HSN_CODE',
            referencedColumnName: 'hsnCode',
          }),
          __metadata(
            'design:type',
            typeof (_d =
              typeof hsn_entity_1.HsnEntity !== 'undefined' &&
              hsn_entity_1.HsnEntity) === 'function'
              ? _d
              : Object,
          ),
        ],
        ItemEntity.prototype,
        'hsn',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_UNIT',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ItemEntity.prototype,
        'itemUnit',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_ACTIVE',
            type: 'boolean',
            default: true,
          }),
          __metadata('design:type', Boolean),
        ],
        ItemEntity.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_e = typeof Date !== 'undefined' && Date) === 'function'
              ? _e
              : Object,
          ),
        ],
        ItemEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_f = typeof Date !== 'undefined' && Date) === 'function'
              ? _f
              : Object,
          ),
        ],
        ItemEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        ItemEntity.prototype,
        'generateId',
        null,
      );
      exports.ItemEntity = ItemEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'ITM_MAST' })],
        ItemEntity,
      );

      /***/
    },
    /* 49 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DesignEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      let DesignEntity = class DesignEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.designCode}`;
        }
      };
      exports.DesignEntity = DesignEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        DesignEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        DesignEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        DesignEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'DEG_CODE', type: 'int' }),
          __metadata('design:type', Number),
        ],
        DesignEntity.prototype,
        'designCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DEG_DESC',
            type: 'varchar',
            length: 250,
          }),
          __metadata('design:type', String),
        ],
        DesignEntity.prototype,
        'designDescription',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DEG_RATE',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DesignEntity.prototype,
        'designRate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LST_DATE',
            type: 'date',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        DesignEntity.prototype,
        'lastDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        DesignEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        DesignEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        DesignEntity.prototype,
        'generateId',
        null,
      );
      exports.DesignEntity = DesignEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'DEG_MAST' })],
        DesignEntity,
      );

      /***/
    },
    /* 50 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.LotEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const item_entity_1 = __webpack_require__(48);
      let LotEntity = class LotEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.lotNumber}`;
        }
      };
      exports.LotEntity = LotEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 40,
          }),
          __metadata('design:type', String),
        ],
        LotEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        LotEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        LotEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LOT_NMBR',
            type: 'varchar',
            length: 25,
          }),
          __metadata('design:type', String),
        ],
        LotEntity.prototype,
        'lotNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_CODE',
            type: 'varchar',
            length: 5,
          }),
          __metadata('design:type', String),
        ],
        LotEntity.prototype,
        'itemCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => item_entity_1.ItemEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'ITM_CODE',
            referencedColumnName: 'itemCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof item_entity_1.ItemEntity !== 'undefined' &&
              item_entity_1.ItemEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        LotEntity.prototype,
        'item',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_ACTIVE',
            type: 'boolean',
            default: true,
            nullable: true,
          }),
          __metadata('design:type', Boolean),
        ],
        LotEntity.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        LotEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        LotEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        LotEntity.prototype,
        'generateId',
        null,
      );
      exports.LotEntity = LotEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'LOT_MAST' })],
        LotEntity,
      );

      /***/
    },
    /* 51 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.GradeEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      let GradeEntity = class GradeEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.gradeCode}`;
        }
      };
      exports.GradeEntity = GradeEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 30,
          }),
          __metadata('design:type', String),
        ],
        GradeEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        GradeEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        GradeEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRD_CODE',
            type: 'varchar',
            length: 15,
          }),
          __metadata('design:type', String),
        ],
        GradeEntity.prototype,
        'gradeCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRD_NAME',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        GradeEntity.prototype,
        'gradeName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IDX_DISP',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        GradeEntity.prototype,
        'displayIndex',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        GradeEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        GradeEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        GradeEntity.prototype,
        'generateId',
        null,
      );
      exports.GradeEntity = GradeEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'GRD_MAST' })],
        GradeEntity,
      );

      /***/
    },
    /* 52 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SubGradeEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const grade_entity_1 = __webpack_require__(51);
      let SubGradeEntity = class SubGradeEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.subGradeCode}_${this.gradeCode}`;
        }
      };
      exports.SubGradeEntity = SubGradeEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        SubGradeEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        SubGradeEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        SubGradeEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'SUB_GCOD', type: 'int' }),
          __metadata('design:type', Number),
        ],
        SubGradeEntity.prototype,
        'subGradeCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRD_NAME',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        SubGradeEntity.prototype,
        'subGradeName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRD_CODE',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        SubGradeEntity.prototype,
        'gradeCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => grade_entity_1.GradeEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'GRD_CODE',
            referencedColumnName: 'gradeCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof grade_entity_1.GradeEntity !== 'undefined' &&
              grade_entity_1.GradeEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        SubGradeEntity.prototype,
        'grade',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRD_STWT',
            type: 'decimal',
            precision: 18,
            scale: 3,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        SubGradeEntity.prototype,
        'startWeight',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRD_ENWT',
            type: 'decimal',
            precision: 18,
            scale: 3,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        SubGradeEntity.prototype,
        'endWeight',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'RAT_DIFF',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        SubGradeEntity.prototype,
        'rateDifference',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IDX_DISP',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        SubGradeEntity.prototype,
        'displayIndex',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        SubGradeEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        SubGradeEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        SubGradeEntity.prototype,
        'generateId',
        null,
      );
      exports.SubGradeEntity = SubGradeEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'SUB_GRAD' })],
        SubGradeEntity,
      );

      /***/
    },
    /* 53 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.PriceListEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const item_entity_1 = __webpack_require__(48);
      let PriceListEntity = class PriceListEntity {};
      exports.PriceListEntity = PriceListEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        PriceListEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        PriceListEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        PriceListEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ITM_CODE', type: 'char', length: 5 }),
          __metadata('design:type', String),
        ],
        PriceListEntity.prototype,
        'itemCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => item_entity_1.ItemEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'ITM_CODE',
            referencedColumnName: 'itemCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof item_entity_1.ItemEntity !== 'undefined' &&
              item_entity_1.ItemEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        PriceListEntity.prototype,
        'item',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_RATE',
            type: 'decimal',
            precision: 18,
            scale: 2,
          }),
          __metadata('design:type', Number),
        ],
        PriceListEntity.prototype,
        'itemRate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'EFF_DATE', type: 'datetime' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        PriceListEntity.prototype,
        'effectiveDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_GRAD',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        PriceListEntity.prototype,
        'gradeName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'SUB_GCOD', type: 'int' }),
          __metadata('design:type', Number),
        ],
        PriceListEntity.prototype,
        'subGradeCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRD_NAME',
            type: 'varchar',
            length: 40,
          }),
          __metadata('design:type', String),
        ],
        PriceListEntity.prototype,
        'subGradeName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        PriceListEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_e = typeof Date !== 'undefined' && Date) === 'function'
              ? _e
              : Object,
          ),
        ],
        PriceListEntity.prototype,
        'updatedAt',
        void 0,
      );
      exports.PriceListEntity = PriceListEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'PRC_LIST' })],
        PriceListEntity,
      );

      /***/
    },
    /* 54 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.PaymentTermEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      let PaymentTermEntity = class PaymentTermEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.paymentCode}`;
        }
      };
      exports.PaymentTermEntity = PaymentTermEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        PaymentTermEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        PaymentTermEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        PaymentTermEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PAY_CODE',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        PaymentTermEntity.prototype,
        'paymentCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PAY_NAME',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        PaymentTermEntity.prototype,
        'paymentName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PAY_PERC',
            type: 'decimal',
            precision: 9,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        PaymentTermEntity.prototype,
        'paymentPercentage',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PAY_TYPE',
            type: 'char',
            length: 1,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        PaymentTermEntity.prototype,
        'paymentType',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DUE_DAYS',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        PaymentTermEntity.prototype,
        'dueDays',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        PaymentTermEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        PaymentTermEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        PaymentTermEntity.prototype,
        'generateId',
        null,
      );
      exports.PaymentTermEntity = PaymentTermEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'PAY_TERM' })],
        PaymentTermEntity,
      );

      /***/
    },
    /* 55 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.PartyGroupEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      let PartyGroupEntity = class PartyGroupEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.groupCode}`;
        }
      };
      exports.PartyGroupEntity = PartyGroupEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        PartyGroupEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        PartyGroupEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        PartyGroupEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'GRP_CODE', type: 'char', length: 4 }),
          __metadata('design:type', String),
        ],
        PartyGroupEntity.prototype,
        'groupCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRP_NAME',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        PartyGroupEntity.prototype,
        'groupName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PHO_NMBR',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        PartyGroupEntity.prototype,
        'phoneNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        PartyGroupEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        PartyGroupEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        PartyGroupEntity.prototype,
        'generateId',
        null,
      );
      exports.PartyGroupEntity = PartyGroupEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'REF_GRUP' })],
        PartyGroupEntity,
      );

      /***/
    },
    /* 56 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.PartyEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      let PartyEntity = class PartyEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.partyCode}`;
        }
      };
      exports.PartyEntity = PartyEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        PartyEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        PartyEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        PartyEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ADR_CODE',
            type: 'varchar',
            length: 6,
          }),
          __metadata('design:type', String),
        ],
        PartyEntity.prototype,
        'partyCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ADR_NAME',
            type: 'varchar',
            length: 60,
          }),
          __metadata('design:type', String),
        ],
        PartyEntity.prototype,
        'partyName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ADR_DETA',
            type: 'varchar',
            length: 300,
            nullable: true,
            default: null,
          }),
          __metadata('design:type', Object),
        ],
        PartyEntity.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PHO_NMBR',
            type: 'varchar',
            length: 50,
            nullable: true,
            default: null,
          }),
          __metadata('design:type', Object),
        ],
        PartyEntity.prototype,
        'phoneNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GST_NMBR',
            type: 'varchar',
            length: 15,
            nullable: true,
            default: null,
          }),
          __metadata('design:type', Object),
        ],
        PartyEntity.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PIN_CODE',
            type: 'varchar',
            length: 6,
            nullable: true,
            default: null,
          }),
          __metadata('design:type', Object),
        ],
        PartyEntity.prototype,
        'pinCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        PartyEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        PartyEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        PartyEntity.prototype,
        'generateId',
        null,
      );
      exports.PartyEntity = PartyEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'REF_ADDR' })],
        PartyEntity,
      );

      /***/
    },
    /* 57 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.PartyMappingEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const party_entity_1 = __webpack_require__(56);
      const party_group_entity_1 = __webpack_require__(55);
      const dealer_entity_1 = __webpack_require__(40);
      let PartyMappingEntity = class PartyMappingEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.ledgerCode}_${this.partyCode}_${this.dealerCode}`;
        }
      };
      exports.PartyMappingEntity = PartyMappingEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 40,
          }),
          __metadata('design:type', String),
        ],
        PartyMappingEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        PartyMappingEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        PartyMappingEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'LED_CODE', type: 'char', length: 6 }),
          __metadata('design:type', String),
        ],
        PartyMappingEntity.prototype,
        'ledgerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ADR_CODE', type: 'char', length: 6 }),
          __metadata('design:type', String),
        ],
        PartyMappingEntity.prototype,
        'partyCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => party_entity_1.PartyEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'ADR_CODE',
            referencedColumnName: 'partyCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof party_entity_1.PartyEntity !== 'undefined' &&
              party_entity_1.PartyEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        PartyMappingEntity.prototype,
        'party',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'GRP_CODE', type: 'char', length: 6 }),
          __metadata('design:type', String),
        ],
        PartyMappingEntity.prototype,
        'groupCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => party_group_entity_1.PartyGroupEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'GRP_CODE',
            referencedColumnName: 'groupCode',
          }),
          __metadata(
            'design:type',
            typeof (_c =
              typeof party_group_entity_1.PartyGroupEntity !== 'undefined' &&
              party_group_entity_1.PartyGroupEntity) === 'function'
              ? _c
              : Object,
          ),
        ],
        PartyMappingEntity.prototype,
        'partyGroup',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_CODE',
            type: 'varchar',
            length: 6,
          }),
          __metadata('design:type', String),
        ],
        PartyMappingEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'DLR_CODE',
            referencedColumnName: 'dealerCode',
          }),
          __metadata(
            'design:type',
            typeof (_d =
              typeof dealer_entity_1.DealerEntity !== 'undefined' &&
              dealer_entity_1.DealerEntity) === 'function'
              ? _d
              : Object,
          ),
        ],
        PartyMappingEntity.prototype,
        'dealer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_e = typeof Date !== 'undefined' && Date) === 'function'
              ? _e
              : Object,
          ),
        ],
        PartyMappingEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_f = typeof Date !== 'undefined' && Date) === 'function'
              ? _f
              : Object,
          ),
        ],
        PartyMappingEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        PartyMappingEntity.prototype,
        'generateId',
        null,
      );
      exports.PartyMappingEntity = PartyMappingEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'MAP_LDAD' })],
        PartyMappingEntity,
      );

      /***/
    },
    /* 58 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DealerOrderEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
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
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 40,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'CUS_CODE', type: 'char', length: 6 }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'CUS_CODE',
            referencedColumnName: 'dealerCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof dealer_entity_1.DealerEntity !== 'undefined' &&
              dealer_entity_1.DealerEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'dealer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'BLG_PRTY_ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'billingPartyId',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => billing_party_entity_1.BillingPartyEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'BLG_PRTY_ID',
            referencedColumnName: 'id',
          }),
          __metadata(
            'design:type',
            typeof (_c =
              typeof billing_party_entity_1.BillingPartyEntity !==
                'undefined' && billing_party_entity_1.BillingPartyEntity) ===
              'function'
              ? _c
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'billingParty',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ORD_NMBR',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'orderNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ORD_DATE', type: 'date' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'orderDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ITM_CODE', type: 'char', length: 5 }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'itemCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => item_entity_1.ItemEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'ITM_CODE',
            referencedColumnName: 'itemCode',
          }),
          __metadata(
            'design:type',
            typeof (_e =
              typeof item_entity_1.ItemEntity !== 'undefined' &&
              item_entity_1.ItemEntity) === 'function'
              ? _e
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'item',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_LOTN',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'lotNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => lot_entity_1.LotEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'ITM_LOTN',
            referencedColumnName: 'lotNumber',
          }),
          __metadata(
            'design:type',
            typeof (_f =
              typeof lot_entity_1.LotEntity !== 'undefined' &&
              lot_entity_1.LotEntity) === 'function'
              ? _f
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'lot',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_GRAD',
            type: 'varchar',
            length: 15,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'itemGrade',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => grade_entity_1.GradeEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'ITM_GRAD',
            referencedColumnName: 'gradeCode',
          }),
          __metadata(
            'design:type',
            typeof (_g =
              typeof grade_entity_1.GradeEntity !== 'undefined' &&
              grade_entity_1.GradeEntity) === 'function'
              ? _g
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'grade',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'SUB_GCOD', type: 'int' }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'subGradeCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => sub_grade_entity_1.SubGradeEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'SUB_GCOD',
            referencedColumnName: 'subGradeCode',
          }),
          __metadata(
            'design:type',
            typeof (_h =
              typeof sub_grade_entity_1.SubGradeEntity !== 'undefined' &&
              sub_grade_entity_1.SubGradeEntity) === 'function'
              ? _h
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'subGrade',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ITM_PCES', type: 'int' }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'boxPieces',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_QNTY',
            type: 'decimal',
            precision: 18,
            scale: 3,
          }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'itemQuantity',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'COP_PCES', type: 'int' }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'copsPieces',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_RATE',
            type: 'decimal',
            precision: 18,
            scale: 2,
          }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'itemRate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MRP_RATE',
            type: 'decimal',
            precision: 18,
            scale: 2,
          }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'mrpRate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_AMNT',
            type: 'decimal',
            precision: 18,
            scale: 2,
          }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'itemAmount',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ENT_DATE',
            type: 'timestamp',
            default: () => 'CURRENT_TIMESTAMP',
          }),
          __metadata(
            'design:type',
            typeof (_j = typeof Date !== 'undefined' && Date) === 'function'
              ? _j
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'entryDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ORD_STAT', type: 'char', length: 1 }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'orderStatus',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'APP_DATE',
            type: 'datetime',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_k = typeof Date !== 'undefined' && Date) === 'function'
              ? _k
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'approvalDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ORD_REMA', type: 'text' }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'orderRemark',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'ORD_NMB1', type: 'int' }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'orderNumber1',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRP_CODE',
            type: 'char',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'groupCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => party_group_entity_1.PartyGroupEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'GRP_CODE',
            referencedColumnName: 'groupCode',
          }),
          __metadata(
            'design:type',
            typeof (_l =
              typeof party_group_entity_1.PartyGroupEntity !== 'undefined' &&
              party_group_entity_1.PartyGroupEntity) === 'function'
              ? _l
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'partyGroup',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ADR_CODE',
            type: 'char',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'partyCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => party_entity_1.PartyEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'ADR_CODE',
            referencedColumnName: 'partyCode',
          }),
          __metadata(
            'design:type',
            typeof (_m =
              typeof party_entity_1.PartyEntity !== 'undefined' &&
              party_entity_1.PartyEntity) === 'function'
              ? _m
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'party',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ORD_REFN',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'orderRefNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'APP_STAT',
            type: 'char',
            length: 1,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'approvalStatus',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'APP_BYNM',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'approvedByName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'APP_QNTY',
            type: 'decimal',
            precision: 18,
            scale: 3,
          }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'approvedQuantity',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'AGE_PERC',
            type: 'decimal',
            precision: 18,
            scale: 2,
            default: 0.0,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'agePercentage',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_DEGN',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'itemDesign',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_COLN',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'itemColor',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'SHD_NAME',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerOrderEntity.prototype,
        'shadeName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BEM_ENDS',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'beamEnds',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BEM_WDTH',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'beamWidth',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BEM_LNTH',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DealerOrderEntity.prototype,
        'beamLength',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_o = typeof Date !== 'undefined' && Date) === 'function'
              ? _o
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_p = typeof Date !== 'undefined' && Date) === 'function'
              ? _p
              : Object,
          ),
        ],
        DealerOrderEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        DealerOrderEntity.prototype,
        'generateId',
        null,
      );
      exports.DealerOrderEntity = DealerOrderEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'DLR_ORDR' })],
        DealerOrderEntity,
      );

      /***/
    },
    /* 59 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a,
        _b,
        _c,
        _d,
        _e,
        _f,
        _g,
        _h,
        _j,
        _k,
        _l,
        _m,
        _o,
        _p,
        _q,
        _r,
        _s,
        _t;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DeliveryOrderEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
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
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 40,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'BLG_PRTY_ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'billingPartyId',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => billing_party_entity_1.BillingPartyEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'BLG_PRTY_ID',
            referencedColumnName: 'id',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof billing_party_entity_1.BillingPartyEntity !==
                'undefined' && billing_party_entity_1.BillingPartyEntity) ===
              'function'
              ? _b
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'billingParty',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'BIL_DATE', type: 'datetime' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'billDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_NMBR',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'deliveryOrderNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRP_CODE',
            type: 'char',
            length: 4,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'groupCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => party_group_entity_1.PartyGroupEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'GRP_CODE',
            referencedColumnName: 'groupCode',
          }),
          __metadata(
            'design:type',
            typeof (_d =
              typeof party_group_entity_1.PartyGroupEntity !== 'undefined' &&
              party_group_entity_1.PartyGroupEntity) === 'function'
              ? _d
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'partyGroup',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ADR_CODE',
            type: 'char',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'partyCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => party_entity_1.PartyEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'ADR_CODE',
            referencedColumnName: 'partyCode',
          }),
          __metadata(
            'design:type',
            typeof (_e =
              typeof party_entity_1.PartyEntity !== 'undefined' &&
              party_entity_1.PartyEntity) === 'function'
              ? _e
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'party',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_CODE',
            type: 'char',
            length: 5,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'itemCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => item_entity_1.ItemEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'ITM_CODE',
            referencedColumnName: 'itemCode',
          }),
          __metadata(
            'design:type',
            typeof (_f =
              typeof item_entity_1.ItemEntity !== 'undefined' &&
              item_entity_1.ItemEntity) === 'function'
              ? _f
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'item',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ORD_NMBR',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'orderNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ORD_DATE',
            type: 'datetime',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_g = typeof Date !== 'undefined' && Date) === 'function'
              ? _g
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'orderDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'SCH_QNTY',
            type: 'decimal',
            precision: 18,
            scale: 3,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'quantity',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BAL_QNTY',
            type: 'decimal',
            precision: 18,
            scale: 3,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'balanceQuantity',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'SCH_PCES',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'boxPieces',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ORD_ID',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'orderId',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ORD_RATE',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'orderRate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LOT_NMBR',
            type: 'varchar',
            length: 45,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'lotNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => lot_entity_1.LotEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'LOT_NMBR',
            referencedColumnName: 'lotNumber',
          }),
          __metadata(
            'design:type',
            typeof (_h =
              typeof lot_entity_1.LotEntity !== 'undefined' &&
              lot_entity_1.LotEntity) === 'function'
              ? _h
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'lot',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_GRAD',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'itemGrade',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => grade_entity_1.GradeEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'ITM_GRAD',
            referencedColumnName: 'gradeCode',
          }),
          __metadata(
            'design:type',
            typeof (_j =
              typeof grade_entity_1.GradeEntity !== 'undefined' &&
              grade_entity_1.GradeEntity) === 'function'
              ? _j
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'grade',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_RATE',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'itemRate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'SUB_GCOD',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'subGradeCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => sub_grade_entity_1.SubGradeEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'SUB_GCOD',
            referencedColumnName: 'subGradeCode',
          }),
          __metadata(
            'design:type',
            typeof (_k =
              typeof sub_grade_entity_1.SubGradeEntity !== 'undefined' &&
              sub_grade_entity_1.SubGradeEntity) === 'function'
              ? _k
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'subGrade',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PAY_CODE',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'paymentCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => payment_term_entity_1.PaymentTermEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'PAY_CODE',
            referencedColumnName: 'paymentCode',
          }),
          __metadata(
            'design:type',
            typeof (_l =
              typeof payment_term_entity_1.PaymentTermEntity !== 'undefined' &&
              payment_term_entity_1.PaymentTermEntity) === 'function'
              ? _l
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'paymentTerm',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'COM_REQD',
            type: 'boolean',
            nullable: true,
          }),
          __metadata('design:type', Boolean),
        ],
        DeliveryOrderEntity.prototype,
        'advancedReceived',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'APP_DATE',
            type: 'datetime',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_m = typeof Date !== 'undefined' && Date) === 'function'
              ? _m
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'approvalDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'APP_BYNM',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'approvedByName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'APP_QNTY',
            type: 'decimal',
            precision: 18,
            scale: 3,
            default: 0.0,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'approvedQuantity',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'APP_REMA',
            type: 'text',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'approvalRemark',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_REMA',
            type: 'text',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'billRemark',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'COP_PCES',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'copsPieces',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PDS_COMP',
            type: 'char',
            length: 4,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'pdsCompany',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PDS_BRAN',
            type: 'char',
            length: 2,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'pdsBranch',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PDS_TRAN',
            type: 'char',
            length: 14,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'pdsTransaction',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'PDS_QNTY',
            type: 'decimal',
            precision: 18,
            scale: 3,
            default: 0.0,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'saleQuantity',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_NMB1',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'billNumber1',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CLN_NMBR',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'challanNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CLN_DATE',
            type: 'datetime',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_o = typeof Date !== 'undefined' && Date) === 'function'
              ? _o
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'challanDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DSP_QNTY',
            type: 'decimal',
            precision: 18,
            scale: 3,
            default: 0.0,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'dspQuantity',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'EWY_NMBR',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'ewayBillNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'EWY_DATE',
            type: 'date',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_p = typeof Date !== 'undefined' && Date) === 'function'
              ? _p
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'ewayBillDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'VEH_NMBR',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'vehicleNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LRN_NMBR',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'lrNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LRN_DATE',
            type: 'datetime',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_q = typeof Date !== 'undefined' && Date) === 'function'
              ? _q
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'lrDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'EIN_NMBR',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'eInvoiceNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'CUS_CODE', type: 'char', length: 6 }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'CUS_CODE',
            referencedColumnName: 'dealerCode',
          }),
          __metadata(
            'design:type',
            typeof (_r =
              typeof dealer_entity_1.DealerEntity !== 'undefined' &&
              dealer_entity_1.DealerEntity) === 'function'
              ? _r
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'dealer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BAS_RATE',
            type: 'decimal',
            precision: 18,
            scale: 4,
            default: 0.0,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'basicRate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MRP_RATE',
            type: 'decimal',
            precision: 18,
            scale: 4,
            default: 0.0,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'mrpRate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'SCH_RATE',
            type: 'decimal',
            precision: 18,
            scale: 4,
            default: 0.0,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DeliveryOrderEntity.prototype,
        'netRate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'APP_STAT',
            type: 'varchar',
            length: 1,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DeliveryOrderEntity.prototype,
        'approvalStatus',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_s = typeof Date !== 'undefined' && Date) === 'function'
              ? _s
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_t = typeof Date !== 'undefined' && Date) === 'function'
              ? _t
              : Object,
          ),
        ],
        DeliveryOrderEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        DeliveryOrderEntity.prototype,
        'generateId',
        null,
      );
      exports.DeliveryOrderEntity = DeliveryOrderEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'DLR_SCHT' })],
        DeliveryOrderEntity,
      );

      /***/
    },
    /* 60 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.AccountLedgerEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const company_entity_1 = __webpack_require__(41);
      const dealer_entity_1 = __webpack_require__(40);
      let AccountLedgerEntity = class AccountLedgerEntity {};
      exports.AccountLedgerEntity = AccountLedgerEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        AccountLedgerEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        AccountLedgerEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_CODE',
            type: 'varchar',
            length: 10,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'DLR_CODE',
            referencedColumnName: 'dealerCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof dealer_entity_1.DealerEntity !== 'undefined' &&
              dealer_entity_1.DealerEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        AccountLedgerEntity.prototype,
        'dealer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_CODE',
            type: 'varchar',
            length: 6,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'companyCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => company_entity_1.CompanyEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'CMP_CODE',
            referencedColumnName: 'companyCode',
          }),
          __metadata(
            'design:type',
            typeof (_c =
              typeof company_entity_1.CompanyEntity !== 'undefined' &&
              company_entity_1.CompanyEntity) === 'function'
              ? _c
              : Object,
          ),
        ],
        AccountLedgerEntity.prototype,
        'company',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BRN_CODE',
            type: 'char',
            length: 3,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'branchCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'TRN_CODE',
            type: 'varchar',
            length: 16,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'transactionCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'TRN_SRNO', type: 'char', length: 2 }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'transactionSerialNo',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'VOU_TYPE',
            type: 'varchar',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'voucherType',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'USR_CODE',
            type: 'varchar',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'userCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'LED_CODE', type: 'char', length: 6 }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'ledgerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BOK_CODE',
            type: 'char',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'bookCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DBT_AMNT',
            type: 'decimal',
            precision: 18,
            scale: 2,
            default: 0.0,
          }),
          __metadata('design:type', Number),
        ],
        AccountLedgerEntity.prototype,
        'debitAmount',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CRD_AMNT',
            type: 'decimal',
            precision: 18,
            scale: 2,
            default: 0.0,
          }),
          __metadata('design:type', Number),
        ],
        AccountLedgerEntity.prototype,
        'creditAmount',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'TRN_NARR',
            type: 'text',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'transactionNarration',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_NMBR',
            type: 'varchar',
            length: 25,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'billNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CHQ_NMBR',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'chequeNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LHD_CODE',
            type: 'char',
            length: 4,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'ledgerHeadCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'TRN_DATE', type: 'date' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        AccountLedgerEntity.prototype,
        'transactionDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_NAME',
            type: 'varchar',
            length: 150,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'companyName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_ADDR',
            type: 'varchar',
            length: 300,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'companyAddress',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_GSTN',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'companyGstNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_PHON',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'companyPhone',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LED_NAME',
            type: 'varchar',
            length: 150,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'ledgerName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BOK_NAME',
            type: 'varchar',
            length: 150,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'bookName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LHD_NAME',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'ledgerHeadName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRP_NAME',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'groupName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRP_CODE',
            type: 'varchar',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'groupCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LED_ADDR',
            type: 'varchar',
            length: 300,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        AccountLedgerEntity.prototype,
        'ledgerAddress',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_e = typeof Date !== 'undefined' && Date) === 'function'
              ? _e
              : Object,
          ),
        ],
        AccountLedgerEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_f = typeof Date !== 'undefined' && Date) === 'function'
              ? _f
              : Object,
          ),
        ],
        AccountLedgerEntity.prototype,
        'updatedAt',
        void 0,
      );
      exports.AccountLedgerEntity = AccountLedgerEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'ACC_CRDR' })],
        AccountLedgerEntity,
      );

      /***/
    },
    /* 61 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f, _g;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ComplaintEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const dealer_entity_1 = __webpack_require__(40);
      const enum_1 = __webpack_require__(7);
      const complaint_action_log_entity_1 = __webpack_require__(62);
      let ComplaintEntity = class ComplaintEntity {};
      exports.ComplaintEntity = ComplaintEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        ComplaintEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        ComplaintEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        ComplaintEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMPLN_NMBR',
            type: 'varchar',
            length: 20,
          }),
          __metadata('design:type', String),
        ],
        ComplaintEntity.prototype,
        'complaintNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'CMPLN_DATE', type: 'date' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        ComplaintEntity.prototype,
        'complaintDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMPLN_TIME',
            type: 'time',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintEntity.prototype,
        'complaintTime',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMPLN_TYPE',
            type: 'varchar',
            length: 100,
          }),
          __metadata('design:type', String),
        ],
        ComplaintEntity.prototype,
        'complaintType',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMPLN_DESC',
            type: 'text',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintEntity.prototype,
        'complaintDescription',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CP_NAME',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintEntity.prototype,
        'concernPersonName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CON_NMBR',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintEntity.prototype,
        'contactNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'REF_INVN',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintEntity.prototype,
        'referenceInvoiceNo',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'INV_DATE',
            type: 'date',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        ComplaintEntity.prototype,
        'invoiceDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_CODE',
            type: 'varchar',
            length: 10,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'DLR_CODE',
            referencedColumnName: 'dealerCode',
          }),
          __metadata(
            'design:type',
            typeof (_d =
              typeof dealer_entity_1.DealerEntity !== 'undefined' &&
              dealer_entity_1.DealerEntity) === 'function'
              ? _d
              : Object,
          ),
        ],
        ComplaintEntity.prototype,
        'dealer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_BY',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintEntity.prototype,
        'complaintBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_STAT',
            type: 'enum',
            enum: enum_1.ComplaintStatusEnum,
            default: enum_1.ComplaintStatusEnum.PENDING,
          }),
          __metadata(
            'design:type',
            typeof (_e =
              typeof enum_1.ComplaintStatusEnum !== 'undefined' &&
              enum_1.ComplaintStatusEnum) === 'function'
              ? _e
              : Object,
          ),
        ],
        ComplaintEntity.prototype,
        'status',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CRT_BY',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintEntity.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_f = typeof Date !== 'undefined' && Date) === 'function'
              ? _f
              : Object,
          ),
        ],
        ComplaintEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_g = typeof Date !== 'undefined' && Date) === 'function'
              ? _g
              : Object,
          ),
        ],
        ComplaintEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.OneToMany)(
            () => complaint_action_log_entity_1.ComplaintActionLogEntity,
            (log) => log.complaint,
          ),
          __metadata('design:type', Array),
        ],
        ComplaintEntity.prototype,
        'actionLogs',
        void 0,
      );
      exports.ComplaintEntity = ComplaintEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'COMPLAINT' })],
        ComplaintEntity,
      );

      /***/
    },
    /* 62 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ComplaintActionLogEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const complaint_entity_1 = __webpack_require__(61);
      let ComplaintActionLogEntity = class ComplaintActionLogEntity {};
      exports.ComplaintActionLogEntity = ComplaintActionLogEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        ComplaintActionLogEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'CMP_ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        ComplaintActionLogEntity.prototype,
        'complaintId',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => complaint_entity_1.ComplaintEntity,
            (complaint) => complaint.actionLogs,
            {
              onDelete: 'CASCADE',
            },
          ),
          (0, typeorm_1.JoinColumn)({ name: 'CMP_ID' }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof complaint_entity_1.ComplaintEntity !== 'undefined' &&
              complaint_entity_1.ComplaintEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        ComplaintActionLogEntity.prototype,
        'complaint',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'FLW_DATE',
            type: 'date',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        ComplaintActionLogEntity.prototype,
        'followUpDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'FLW_BY',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintActionLogEntity.prototype,
        'followUpBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CON_PRSN',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintActionLogEntity.prototype,
        'contactPerson',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ACTN_DESC',
            type: 'text',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintActionLogEntity.prototype,
        'description',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_VISIT',
            type: 'boolean',
            default: false,
          }),
          __metadata('design:type', Boolean),
        ],
        ComplaintActionLogEntity.prototype,
        'isVisited',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'VST_DATE',
            type: 'date',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        ComplaintActionLogEntity.prototype,
        'visitedDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'VST_DESC',
            type: 'text',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintActionLogEntity.prototype,
        'visitDescription',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_CLOSE',
            type: 'boolean',
            default: false,
          }),
          __metadata('design:type', Boolean),
        ],
        ComplaintActionLogEntity.prototype,
        'isClosingEntry',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CLS_REMA',
            type: 'text',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintActionLogEntity.prototype,
        'closingRemark',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CLS_DATE',
            type: 'datetime',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        ComplaintActionLogEntity.prototype,
        'closingDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CLS_BY',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        ComplaintActionLogEntity.prototype,
        'closingBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_e = typeof Date !== 'undefined' && Date) === 'function'
              ? _e
              : Object,
          ),
        ],
        ComplaintActionLogEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_f = typeof Date !== 'undefined' && Date) === 'function'
              ? _f
              : Object,
          ),
        ],
        ComplaintActionLogEntity.prototype,
        'updatedAt',
        void 0,
      );
      exports.ComplaintActionLogEntity = ComplaintActionLogEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'COMPLAINT_ACTION_LOG' })],
        ComplaintActionLogEntity,
      );

      /***/
    },
    /* 63 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f, _g, _h;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DealerRequestEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const dealer_entity_1 = __webpack_require__(40);
      const enum_1 = __webpack_require__(7);
      const interface_1 = __webpack_require__(30);
      let DealerRequestEntity = class DealerRequestEntity {};
      exports.DealerRequestEntity = DealerRequestEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        DealerRequestEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_CODE',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        DealerRequestEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'DLR_CODE',
            referencedColumnName: 'dealerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof dealer_entity_1.DealerEntity !== 'undefined' &&
              dealer_entity_1.DealerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        DealerRequestEntity.prototype,
        'dealer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        DealerRequestEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        DealerRequestEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'REQ_STAT',
            type: 'enum',
            enum: enum_1.DealerStatusEnum,
            default: enum_1.DealerStatusEnum.PENDING,
          }),
          __metadata(
            'design:type',
            typeof (_c =
              typeof enum_1.DealerStatusEnum !== 'undefined' &&
              enum_1.DealerStatusEnum) === 'function'
              ? _c
              : Object,
          ),
        ],
        DealerRequestEntity.prototype,
        'status',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'REQ_DATE', type: 'datetime' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        DealerRequestEntity.prototype,
        'requestDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_PRMISN',
            type: 'json',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_e =
              typeof interface_1.SubscriptionPermissions !== 'undefined' &&
              interface_1.SubscriptionPermissions) === 'function'
              ? _e
              : Object,
          ),
        ],
        DealerRequestEntity.prototype,
        'permissions',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'RES_DATE',
            type: 'datetime',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_f = typeof Date !== 'undefined' && Date) === 'function'
              ? _f
              : Object,
          ),
        ],
        DealerRequestEntity.prototype,
        'responseDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'RES_BY',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DealerRequestEntity.prototype,
        'responseBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'REJ_REAS',
            type: 'text',
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerRequestEntity.prototype,
        'rejectionReason',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'REQ_REMA',
            type: 'text',
            nullable: true,
          }),
          __metadata('design:type', Object),
        ],
        DealerRequestEntity.prototype,
        'requestRemark',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_g = typeof Date !== 'undefined' && Date) === 'function'
              ? _g
              : Object,
          ),
        ],
        DealerRequestEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_h = typeof Date !== 'undefined' && Date) === 'function'
              ? _h
              : Object,
          ),
        ],
        DealerRequestEntity.prototype,
        'updatedAt',
        void 0,
      );
      exports.DealerRequestEntity = DealerRequestEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'DEALER_REQUEST' })],
        DealerRequestEntity,
      );

      /***/
    },
    /* 64 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f, _g;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DocumentEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const dealer_entity_1 = __webpack_require__(40);
      const company_entity_1 = __webpack_require__(41);
      const document_type_enum_1 = __webpack_require__(14);
      let DocumentEntity = class DocumentEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.companyCode}_${this.branchCode}_${this.transactionCode}`;
        }
      };
      exports.DocumentEntity = DocumentEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({ name: 'ID', type: 'varchar' }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        DocumentEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'CMP_CODE', type: 'char', length: 4 }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'companyCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => company_entity_1.CompanyEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'CMP_CODE',
            referencedColumnName: 'companyCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof company_entity_1.CompanyEntity !== 'undefined' &&
              company_entity_1.CompanyEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        DocumentEntity.prototype,
        'company',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'BRN_CODE', type: 'char', length: 2 }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'branchCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'TRN_CODE', type: 'char', length: 14 }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'transactionCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_DATE',
            type: 'datetime',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        DocumentEntity.prototype,
        'billDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_NMBR',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'billNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LED_CODE',
            type: 'char',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'ledgerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BOK_CODE',
            type: 'char',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'bookCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_PCES',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DocumentEntity.prototype,
        'billPieces',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_QNTY',
            type: 'decimal',
            precision: 18,
            scale: 3,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DocumentEntity.prototype,
        'billQuantity',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_NETA',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        DocumentEntity.prototype,
        'billNetAmount',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LED_NAME',
            type: 'varchar',
            length: 250,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'ledgerName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BOK_NAME',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'bookName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DOC_TYPE',
            type: 'enum',
            enum: document_type_enum_1.DocumentTypeEnum,
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_d =
              typeof document_type_enum_1.DocumentTypeEnum !== 'undefined' &&
              document_type_enum_1.DocumentTypeEnum) === 'function'
              ? _d
              : Object,
          ),
        ],
        DocumentEntity.prototype,
        'documentType',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CUS_CODE',
            type: 'char',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'CUS_CODE',
            referencedColumnName: 'dealerCode',
          }),
          __metadata(
            'design:type',
            typeof (_e =
              typeof dealer_entity_1.DealerEntity !== 'undefined' &&
              dealer_entity_1.DealerEntity) === 'function'
              ? _e
              : Object,
          ),
        ],
        DocumentEntity.prototype,
        'dealer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LED_PHON',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'ledgerPhone',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DOC_NAME',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'documentName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_FILE',
            type: 'varchar',
            length: 45,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'billFile',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GST_NMBR',
            type: 'varchar',
            length: 16,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        DocumentEntity.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_f = typeof Date !== 'undefined' && Date) === 'function'
              ? _f
              : Object,
          ),
        ],
        DocumentEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_g = typeof Date !== 'undefined' && Date) === 'function'
              ? _g
              : Object,
          ),
        ],
        DocumentEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        DocumentEntity.prototype,
        'generateId',
        null,
      );
      exports.DocumentEntity = DocumentEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'DOC_PRINT' })],
        DocumentEntity,
      );

      /***/
    },
    /* 65 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SyncStatusEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      let SyncStatusEntity = class SyncStatusEntity {};
      exports.SyncStatusEntity = SyncStatusEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        SyncStatusEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        SyncStatusEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'TBL_NAME',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        SyncStatusEntity.prototype,
        'tableName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LAST_SYNC',
            type: 'datetime',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_a = typeof Date !== 'undefined' && Date) === 'function'
              ? _a
              : Object,
          ),
        ],
        SyncStatusEntity.prototype,
        'lastSyncAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'SYNC_STATUS',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        SyncStatusEntity.prototype,
        'status',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'REMARKS',
            type: 'text',
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        SyncStatusEntity.prototype,
        'remarks',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            {
              createForeignKeyConstraints: false,
            },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        SyncStatusEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        SyncStatusEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        SyncStatusEntity.prototype,
        'updatedAt',
        void 0,
      );
      exports.SyncStatusEntity = SyncStatusEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'SYNC_STATUS' })],
        SyncStatusEntity,
      );

      /***/
    },
    /* 66 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.OutstandingFormatEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const dealer_entity_1 = __webpack_require__(40);
      let OutstandingFormatEntity = class OutstandingFormatEntity {};
      exports.OutstandingFormatEntity = OutstandingFormatEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        OutstandingFormatEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        OutstandingFormatEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        OutstandingFormatEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_CODE',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        OutstandingFormatEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'DLR_CODE',
            referencedColumnName: 'dealerCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof dealer_entity_1.DealerEntity !== 'undefined' &&
              dealer_entity_1.DealerEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        OutstandingFormatEntity.prototype,
        'dealer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'FMT_NAME',
            type: 'varchar',
            length: 100,
          }),
          __metadata('design:type', String),
        ],
        OutstandingFormatEntity.prototype,
        'formatName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'FMT_COLS', type: 'json' }),
          __metadata('design:type', Array),
        ],
        OutstandingFormatEntity.prototype,
        'formatColumns',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRP_COLS',
            type: 'json',
            nullable: true,
          }),
          __metadata('design:type', Array),
        ],
        OutstandingFormatEntity.prototype,
        'groupByColumns',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_DEFAULT',
            type: 'boolean',
            default: false,
          }),
          __metadata('design:type', Boolean),
        ],
        OutstandingFormatEntity.prototype,
        'isDefault',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_ACTIVE',
            type: 'boolean',
            default: true,
          }),
          __metadata('design:type', Boolean),
        ],
        OutstandingFormatEntity.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CREATED_BY',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingFormatEntity.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'UPDATED_BY',
            type: 'varchar',
            length: 100,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingFormatEntity.prototype,
        'updatedBy',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        OutstandingFormatEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        OutstandingFormatEntity.prototype,
        'updatedAt',
        void 0,
      );
      exports.OutstandingFormatEntity = OutstandingFormatEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'OUTSTANDING_FORMAT' })],
        OutstandingFormatEntity,
      );

      /***/
    },
    /* 67 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.OutstandingEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      const dealer_entity_1 = __webpack_require__(40);
      let OutstandingEntity = class OutstandingEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.companyCode}_${this.branchCode}_${this.transactionCode}`;
        }
      };
      exports.OutstandingEntity = OutstandingEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        OutstandingEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_CODE',
            type: 'varchar',
            length: 10,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'companyCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BRN_CODE',
            type: 'char',
            length: 2,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'branchCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'TRN_CODE',
            type: 'varchar',
            length: 14,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'transactionCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_DATE',
            type: 'date',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        OutstandingEntity.prototype,
        'billDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_NMBR',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'billNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_NETA',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        OutstandingEntity.prototype,
        'netAmount',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DUE_DAYS',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        OutstandingEntity.prototype,
        'creditDays',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DUE_DATE',
            type: 'date',
            nullable: true,
          }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        OutstandingEntity.prototype,
        'dueDate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'TOT_RAMT',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        OutstandingEntity.prototype,
        'totalReceiptAmount',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BALANCE',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        OutstandingEntity.prototype,
        'dueAmount',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CUS_CODE',
            type: 'char',
            length: 6,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'CUS_CODE',
            referencedColumnName: 'dealerCode',
          }),
          __metadata(
            'design:type',
            typeof (_d =
              typeof dealer_entity_1.DealerEntity !== 'undefined' &&
              dealer_entity_1.DealerEntity) === 'function'
              ? _d
              : Object,
          ),
        ],
        OutstandingEntity.prototype,
        'dealer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'EMP_NAME',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'collectionMan',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LED_NAME',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'partyName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ARE_NAME',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'areaName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'AGE_NAME',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'agentName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRP_NAME',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'groupName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LED_PHON',
            type: 'varchar',
            length: 13,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'partyPhone',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'AGE_PHON',
            type: 'varchar',
            length: 13,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'agentPhone',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_ALIS',
            type: 'varchar',
            length: 30,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'companyAlias',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'OFF_ADDR',
            type: 'varchar',
            length: 250,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'officeAddress',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLY_NAME',
            type: 'varchar',
            length: 150,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'deliveryPartyName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLY_ADDR',
            type: 'varchar',
            length: 250,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'deliveryAddress',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'SAL_MANS',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'salesMan',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'BIL_QNTY',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        OutstandingEntity.prototype,
        'quantity',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'INT_RATE',
            type: 'decimal',
            precision: 18,
            scale: 2,
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        OutstandingEntity.prototype,
        'interestRate',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GST_NMBR',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LED_CODE',
            type: 'varchar',
            length: 20,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'partyCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ITM_DEGN',
            type: 'varchar',
            length: 40,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'brandDesign',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CMP_NAME',
            type: 'varchar',
            length: 150,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        OutstandingEntity.prototype,
        'companyName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_e = typeof Date !== 'undefined' && Date) === 'function'
              ? _e
              : Object,
          ),
        ],
        OutstandingEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_f = typeof Date !== 'undefined' && Date) === 'function'
              ? _f
              : Object,
          ),
        ],
        OutstandingEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        OutstandingEntity.prototype,
        'generateId',
        null,
      );
      exports.OutstandingEntity = OutstandingEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'RPT_OS' })],
        OutstandingEntity,
      );

      /***/
    },
    /* 68 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SubscriptionDealerEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const subscription_entity_1 = __webpack_require__(29);
      const dealer_entity_1 = __webpack_require__(40);
      const manufacturer_entity_1 = __webpack_require__(27);
      let SubscriptionDealerEntity = class SubscriptionDealerEntity {};
      exports.SubscriptionDealerEntity = SubscriptionDealerEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'ID', type: 'int' }),
          __metadata('design:type', Number),
        ],
        SubscriptionDealerEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'SUBS_CODE',
            type: 'varchar',
            length: 8,
          }),
          __metadata('design:type', String),
        ],
        SubscriptionDealerEntity.prototype,
        'subscriptionCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 8,
          }),
          __metadata('design:type', String),
        ],
        SubscriptionDealerEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'DLR_CODE',
            type: 'varchar',
            length: 8,
          }),
          __metadata('design:type', String),
        ],
        SubscriptionDealerEntity.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'IS_ACTIVE_IN_SUBS',
            type: 'boolean',
            default: false,
          }),
          __metadata('design:type', Boolean),
        ],
        SubscriptionDealerEntity.prototype,
        'isActiveInSubscription',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => subscription_entity_1.SubscriptionEntity,
            {
              createForeignKeyConstraints: false,
            },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'SUBS_CODE',
            referencedColumnName: 'subscriptionCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof subscription_entity_1.SubscriptionEntity !== 'undefined' &&
              subscription_entity_1.SubscriptionEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        SubscriptionDealerEntity.prototype,
        'subscription',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            {
              createForeignKeyConstraints: false,
            },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_b =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _b
              : Object,
          ),
        ],
        SubscriptionDealerEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(() => dealer_entity_1.DealerEntity, {
            createForeignKeyConstraints: false,
          }),
          (0, typeorm_1.JoinColumn)({
            name: 'DLR_CODE',
            referencedColumnName: 'dealerCode',
          }),
          __metadata(
            'design:type',
            typeof (_c =
              typeof dealer_entity_1.DealerEntity !== 'undefined' &&
              dealer_entity_1.DealerEntity) === 'function'
              ? _c
              : Object,
          ),
        ],
        SubscriptionDealerEntity.prototype,
        'dealer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        SubscriptionDealerEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_e = typeof Date !== 'undefined' && Date) === 'function'
              ? _e
              : Object,
          ),
        ],
        SubscriptionDealerEntity.prototype,
        'updatedAt',
        void 0,
      );
      exports.SubscriptionDealerEntity = SubscriptionDealerEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'SUBS_DLR' })],
        SubscriptionDealerEntity,
      );

      /***/
    },
    /* 69 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.LedMasterEntity = void 0;
      const typeorm_1 = __webpack_require__(28);
      const manufacturer_entity_1 = __webpack_require__(27);
      let LedMasterEntity = class LedMasterEntity {
        generateId() {
          this.id = `${this.manufacturerCode}_${this.ledCode}`;
        }
      };
      exports.LedMasterEntity = LedMasterEntity;
      __decorate(
        [
          (0, typeorm_1.PrimaryColumn)({
            name: 'ID',
            type: 'varchar',
            length: 50,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'id',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MNF_CODE',
            type: 'varchar',
            length: 10,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.ManyToOne)(
            () => manufacturer_entity_1.ManufacturerEntity,
            { createForeignKeyConstraints: false },
          ),
          (0, typeorm_1.JoinColumn)({
            name: 'MNF_CODE',
            referencedColumnName: 'manufacturerCode',
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof manufacturer_entity_1.ManufacturerEntity !== 'undefined' &&
              manufacturer_entity_1.ManufacturerEntity) === 'function'
              ? _a
              : Object,
          ),
        ],
        LedMasterEntity.prototype,
        'manufacturer',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'LED_CODE', type: 'char', length: 6 }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'ledCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LED_NAME',
            type: 'varchar',
            length: 100,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'ledName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'LHD_CODE', type: 'char', length: 3 }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'ledgerHeadCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'OFF_ADDR',
            type: 'varchar',
            length: 200,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'officeAddress',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GST_NMBR',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'LED_PANN',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'panNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'GRP_CODE',
            type: 'char',
            length: 4,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'groupCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'CRE_DAYS', type: 'int' }),
          __metadata('design:type', Number),
        ],
        LedMasterEntity.prototype,
        'creditDays',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({ name: 'CRE_LIMI', type: 'int' }),
          __metadata('design:type', Number),
        ],
        LedMasterEntity.prototype,
        'creditLimit',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'EMA_ADDR',
            type: 'varchar',
            length: 200,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'emailAddress',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'CON_PERS',
            type: 'varchar',
            length: 50,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'contactPerson',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'ARE_CODE',
            type: 'char',
            length: 4,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'areaCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'MOB_NMBR',
            type: 'varchar',
            length: 40,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'OFF_NMBR',
            type: 'varchar',
            length: 40,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'officeNumber',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'EMP_CODE',
            type: 'int',
            nullable: true,
          }),
          __metadata('design:type', Number),
        ],
        LedMasterEntity.prototype,
        'employeeCode',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.Column)({
            name: 'FLD_NAME',
            type: 'varchar',
            length: 15,
            nullable: true,
          }),
          __metadata('design:type', String),
        ],
        LedMasterEntity.prototype,
        'fieldName',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.CreateDateColumn)({ name: 'CREATED_AT' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        LedMasterEntity.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.UpdateDateColumn)({ name: 'UPDATED_AT' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        LedMasterEntity.prototype,
        'updatedAt',
        void 0,
      );
      __decorate(
        [
          (0, typeorm_1.BeforeInsert)(),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', void 0),
        ],
        LedMasterEntity.prototype,
        'generateId',
        null,
      );
      exports.LedMasterEntity = LedMasterEntity = __decorate(
        [(0, typeorm_1.Entity)({ name: 'LED_MAST' })],
        LedMasterEntity,
      );

      /***/
    },
    /* 70 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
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

      /***/
    },
    /* 71 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ManufacturerRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let ManufacturerRepository = class ManufacturerRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(
            entities_1.ManufacturerEntity,
            dataSource.createEntityManager(),
          );
        }
      };
      exports.ManufacturerRepository = ManufacturerRepository;
      exports.ManufacturerRepository = ManufacturerRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        ManufacturerRepository,
      );

      /***/
    },
    /* 72 */
    /***/ (module) => {
      module.exports = require('@nestjs/common/decorators');

      /***/
    },
    /* 73 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SubscriptionRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let SubscriptionRepository = class SubscriptionRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(
            entities_1.SubscriptionEntity,
            dataSource.createEntityManager(),
          );
        }
      };
      exports.SubscriptionRepository = SubscriptionRepository;
      exports.SubscriptionRepository = SubscriptionRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        SubscriptionRepository,
      );

      /***/
    },
    /* 74 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DealerRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let DealerRepository = class DealerRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.DealerEntity, dataSource.createEntityManager());
        }
      };
      exports.DealerRepository = DealerRepository;
      exports.DealerRepository = DealerRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        DealerRepository,
      );

      /***/
    },
    /* 75 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.CompanyRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let CompanyRepository = class CompanyRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.CompanyEntity, dataSource.createEntityManager());
        }
      };
      exports.CompanyRepository = CompanyRepository;
      exports.CompanyRepository = CompanyRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        CompanyRepository,
      );

      /***/
    },
    /* 76 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.OrderConfigRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let OrderConfigRepository = class OrderConfigRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.OrderConfigEntity, dataSource.createEntityManager());
        }
      };
      exports.OrderConfigRepository = OrderConfigRepository;
      exports.OrderConfigRepository = OrderConfigRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        OrderConfigRepository,
      );

      /***/
    },
    /* 77 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.BillingPartyRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const billing_party_entity_1 = __webpack_require__(42);
      let BillingPartyRepository = class BillingPartyRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(
            billing_party_entity_1.BillingPartyEntity,
            dataSource.createEntityManager(),
          );
        }
      };
      exports.BillingPartyRepository = BillingPartyRepository;
      exports.BillingPartyRepository = BillingPartyRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        BillingPartyRepository,
      );

      /***/
    },
    /* 78 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.BillingPartyRequestApprovalRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const billing_party_request_approval_entity_1 = __webpack_require__(43);
      let BillingPartyRequestApprovalRepository = class BillingPartyRequestApprovalRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(
            billing_party_request_approval_entity_1.BillingPartyRequestApprovalEntity,
            dataSource.createEntityManager(),
          );
        }
      };
      exports.BillingPartyRequestApprovalRepository =
        BillingPartyRequestApprovalRepository;
      exports.BillingPartyRequestApprovalRepository =
        BillingPartyRequestApprovalRepository = __decorate(
          [
            (0, decorators_1.Injectable)(),
            __metadata('design:paramtypes', [
              typeof (_a =
                typeof typeorm_1.DataSource !== 'undefined' &&
                typeorm_1.DataSource) === 'function'
                ? _a
                : Object,
            ]),
          ],
          BillingPartyRequestApprovalRepository,
        );

      /***/
    },
    /* 79 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.HsnRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let HsnRepository = class HsnRepository extends typeorm_1.Repository {
        constructor(dataSource) {
          super(entities_1.HsnEntity, dataSource.createEntityManager());
        }
      };
      exports.HsnRepository = HsnRepository;
      exports.HsnRepository = HsnRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        HsnRepository,
      );

      /***/
    },
    /* 80 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ItemHeadRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let ItemHeadRepository = class ItemHeadRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.ItemHeadEntity, dataSource.createEntityManager());
        }
      };
      exports.ItemHeadRepository = ItemHeadRepository;
      exports.ItemHeadRepository = ItemHeadRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        ItemHeadRepository,
      );

      /***/
    },
    /* 81 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ItemGroupRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let ItemGroupRepository = class ItemGroupRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.ItemGroupEntity, dataSource.createEntityManager());
        }
      };
      exports.ItemGroupRepository = ItemGroupRepository;
      exports.ItemGroupRepository = ItemGroupRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        ItemGroupRepository,
      );

      /***/
    },
    /* 82 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ItemRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let ItemRepository = class ItemRepository extends typeorm_1.Repository {
        constructor(dataSource) {
          super(entities_1.ItemEntity, dataSource.createEntityManager());
        }
      };
      exports.ItemRepository = ItemRepository;
      exports.ItemRepository = ItemRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        ItemRepository,
      );

      /***/
    },
    /* 83 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DesignRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let DesignRepository = class DesignRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.DesignEntity, dataSource.createEntityManager());
        }
      };
      exports.DesignRepository = DesignRepository;
      exports.DesignRepository = DesignRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        DesignRepository,
      );

      /***/
    },
    /* 84 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.LotRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let LotRepository = class LotRepository extends typeorm_1.Repository {
        constructor(dataSource) {
          super(entities_1.LotEntity, dataSource.createEntityManager());
        }
      };
      exports.LotRepository = LotRepository;
      exports.LotRepository = LotRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        LotRepository,
      );

      /***/
    },
    /* 85 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.GradeRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let GradeRepository = class GradeRepository extends typeorm_1.Repository {
        constructor(dataSource) {
          super(entities_1.GradeEntity, dataSource.createEntityManager());
        }
      };
      exports.GradeRepository = GradeRepository;
      exports.GradeRepository = GradeRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        GradeRepository,
      );

      /***/
    },
    /* 86 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SubGradeRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let SubGradeRepository = class SubGradeRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.SubGradeEntity, dataSource.createEntityManager());
        }
      };
      exports.SubGradeRepository = SubGradeRepository;
      exports.SubGradeRepository = SubGradeRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        SubGradeRepository,
      );

      /***/
    },
    /* 87 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.PriceListRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let PriceListRepository = class PriceListRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.PriceListEntity, dataSource.createEntityManager());
        }
      };
      exports.PriceListRepository = PriceListRepository;
      exports.PriceListRepository = PriceListRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        PriceListRepository,
      );

      /***/
    },
    /* 88 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.PaymentTermRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let PaymentTermRepository = class PaymentTermRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.PaymentTermEntity, dataSource.createEntityManager());
        }
      };
      exports.PaymentTermRepository = PaymentTermRepository;
      exports.PaymentTermRepository = PaymentTermRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        PaymentTermRepository,
      );

      /***/
    },
    /* 89 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.PartyGroupRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let PartyGroupRepository = class PartyGroupRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.PartyGroupEntity, dataSource.createEntityManager());
        }
      };
      exports.PartyGroupRepository = PartyGroupRepository;
      exports.PartyGroupRepository = PartyGroupRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        PartyGroupRepository,
      );

      /***/
    },
    /* 90 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.PartyRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let PartyRepository = class PartyRepository extends typeorm_1.Repository {
        constructor(dataSource) {
          super(entities_1.PartyEntity, dataSource.createEntityManager());
        }
      };
      exports.PartyRepository = PartyRepository;
      exports.PartyRepository = PartyRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        PartyRepository,
      );

      /***/
    },
    /* 91 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.PartyMappingRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let PartyMappingRepository = class PartyMappingRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(
            entities_1.PartyMappingEntity,
            dataSource.createEntityManager(),
          );
        }
      };
      exports.PartyMappingRepository = PartyMappingRepository;
      exports.PartyMappingRepository = PartyMappingRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        PartyMappingRepository,
      );

      /***/
    },
    /* 92 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DealerOrderRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let DealerOrderRepository = class DealerOrderRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.DealerOrderEntity, dataSource.createEntityManager());
        }
      };
      exports.DealerOrderRepository = DealerOrderRepository;
      exports.DealerOrderRepository = DealerOrderRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        DealerOrderRepository,
      );

      /***/
    },
    /* 93 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DeliveryOrderRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let DeliveryOrderRepository = class DeliveryOrderRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(
            entities_1.DeliveryOrderEntity,
            dataSource.createEntityManager(),
          );
        }
      };
      exports.DeliveryOrderRepository = DeliveryOrderRepository;
      exports.DeliveryOrderRepository = DeliveryOrderRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        DeliveryOrderRepository,
      );

      /***/
    },
    /* 94 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.AccountLedgerRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let AccountLedgerRepository = class AccountLedgerRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(
            entities_1.AccountLedgerEntity,
            dataSource.createEntityManager(),
          );
        }
      };
      exports.AccountLedgerRepository = AccountLedgerRepository;
      exports.AccountLedgerRepository = AccountLedgerRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        AccountLedgerRepository,
      );

      /***/
    },
    /* 95 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ComplaintRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let ComplaintRepository = class ComplaintRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.ComplaintEntity, dataSource.createEntityManager());
        }
      };
      exports.ComplaintRepository = ComplaintRepository;
      exports.ComplaintRepository = ComplaintRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        ComplaintRepository,
      );

      /***/
    },
    /* 96 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ComplaintActionLogRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let ComplaintActionLogRepository = class ComplaintActionLogRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(
            entities_1.ComplaintActionLogEntity,
            dataSource.createEntityManager(),
          );
        }
      };
      exports.ComplaintActionLogRepository = ComplaintActionLogRepository;
      exports.ComplaintActionLogRepository = ComplaintActionLogRepository =
        __decorate(
          [
            (0, decorators_1.Injectable)(),
            __metadata('design:paramtypes', [
              typeof (_a =
                typeof typeorm_1.DataSource !== 'undefined' &&
                typeorm_1.DataSource) === 'function'
                ? _a
                : Object,
            ]),
          ],
          ComplaintActionLogRepository,
        );

      /***/
    },
    /* 97 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DealerRequestRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let DealerRequestRepository = class DealerRequestRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(
            entities_1.DealerRequestEntity,
            dataSource.createEntityManager(),
          );
        }
      };
      exports.DealerRequestRepository = DealerRequestRepository;
      exports.DealerRequestRepository = DealerRequestRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        DealerRequestRepository,
      );

      /***/
    },
    /* 98 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DocumentRepository = void 0;
      const common_1 = __webpack_require__(3);
      const typeorm_1 = __webpack_require__(28);
      const entities_1 = __webpack_require__(26);
      let DocumentRepository = class DocumentRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.DocumentEntity, dataSource.createEntityManager());
          this.dataSource = dataSource;
        }
      };
      exports.DocumentRepository = DocumentRepository;
      exports.DocumentRepository = DocumentRepository = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        DocumentRepository,
      );

      /***/
    },
    /* 99 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SyncStatusRepository = void 0;
      const common_1 = __webpack_require__(3);
      const typeorm_1 = __webpack_require__(28);
      const entities_1 = __webpack_require__(26);
      let SyncStatusRepository = class SyncStatusRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.SyncStatusEntity, dataSource.createEntityManager());
          this.dataSource = dataSource;
        }
      };
      exports.SyncStatusRepository = SyncStatusRepository;
      exports.SyncStatusRepository = SyncStatusRepository = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        SyncStatusRepository,
      );

      /***/
    },
    /* 100 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.OutstandingFormatRepository = void 0;
      const common_1 = __webpack_require__(3);
      const typeorm_1 = __webpack_require__(28);
      const entities_1 = __webpack_require__(26);
      let OutstandingFormatRepository = class OutstandingFormatRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(
            entities_1.OutstandingFormatEntity,
            dataSource.createEntityManager(),
          );
          this.dataSource = dataSource;
        }
      };
      exports.OutstandingFormatRepository = OutstandingFormatRepository;
      exports.OutstandingFormatRepository = OutstandingFormatRepository =
        __decorate(
          [
            (0, common_1.Injectable)(),
            __metadata('design:paramtypes', [
              typeof (_a =
                typeof typeorm_1.DataSource !== 'undefined' &&
                typeorm_1.DataSource) === 'function'
                ? _a
                : Object,
            ]),
          ],
          OutstandingFormatRepository,
        );

      /***/
    },
    /* 101 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.OutstandingRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let OutstandingRepository = class OutstandingRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.OutstandingEntity, dataSource.createEntityManager());
        }
      };
      exports.OutstandingRepository = OutstandingRepository;
      exports.OutstandingRepository = OutstandingRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        OutstandingRepository,
      );

      /***/
    },
    /* 102 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SubscriptionDealerRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let SubscriptionDealerRepository = class SubscriptionDealerRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(
            entities_1.SubscriptionDealerEntity,
            dataSource.createEntityManager(),
          );
        }
      };
      exports.SubscriptionDealerRepository = SubscriptionDealerRepository;
      exports.SubscriptionDealerRepository = SubscriptionDealerRepository =
        __decorate(
          [
            (0, decorators_1.Injectable)(),
            __metadata('design:paramtypes', [
              typeof (_a =
                typeof typeorm_1.DataSource !== 'undefined' &&
                typeorm_1.DataSource) === 'function'
                ? _a
                : Object,
            ]),
          ],
          SubscriptionDealerRepository,
        );

      /***/
    },
    /* 103 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.LedMasterRepository = void 0;
      const typeorm_1 = __webpack_require__(28);
      const decorators_1 = __webpack_require__(72);
      const entities_1 = __webpack_require__(26);
      let LedMasterRepository = class LedMasterRepository
        extends typeorm_1.Repository
      {
        constructor(dataSource) {
          super(entities_1.LedMasterEntity, dataSource.createEntityManager());
        }
      };
      exports.LedMasterRepository = LedMasterRepository;
      exports.LedMasterRepository = LedMasterRepository = __decorate(
        [
          (0, decorators_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof typeorm_1.DataSource !== 'undefined' &&
              typeorm_1.DataSource) === 'function'
              ? _a
              : Object,
          ]),
        ],
        LedMasterRepository,
      );

      /***/
    },
    /* 104 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.Logger = void 0;
      const common_1 = __webpack_require__(3);
      let Logger = class Logger extends common_1.Logger {};
      exports.Logger = Logger;
      exports.Logger = Logger = __decorate(
        [(0, common_1.Injectable)()],
        Logger,
      );

      /***/
    },
    /* 105 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.LoggerModule = void 0;
      const common_1 = __webpack_require__(3);
      const fileLogger_1 = __webpack_require__(106);
      let LoggerModule = class LoggerModule {};
      exports.LoggerModule = LoggerModule;
      exports.LoggerModule = LoggerModule = __decorate(
        [
          (0, common_1.Module)({
            providers: [fileLogger_1.FileLogger],
            exports: [fileLogger_1.FileLogger],
          }),
        ],
        LoggerModule,
      );

      /***/
    },
    /* 106 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __setModuleDefault =
        (this && this.__setModuleDefault) ||
        (Object.create
          ? function (o, v) {
              Object.defineProperty(o, 'default', {
                enumerable: true,
                value: v,
              });
            }
          : function (o, v) {
              o['default'] = v;
            });
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __importStar =
        (this && this.__importStar) ||
        (function () {
          var ownKeys = function (o) {
            ownKeys =
              Object.getOwnPropertyNames ||
              function (o) {
                var ar = [];
                for (var k in o)
                  if (Object.prototype.hasOwnProperty.call(o, k))
                    ar[ar.length] = k;
                return ar;
              };
            return ownKeys(o);
          };
          return function (mod) {
            if (mod && mod.__esModule) return mod;
            var result = {};
            if (mod != null)
              for (var k = ownKeys(mod), i = 0; i < k.length; i++)
                if (k[i] !== 'default') __createBinding(result, mod, k[i]);
            __setModuleDefault(result, mod);
            return result;
          };
        })();
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.FileLogger = void 0;
      const common_1 = __webpack_require__(3);
      const winston = __importStar(__webpack_require__(107));
      __webpack_require__(108);
      let FileLogger = class FileLogger {
        constructor() {
          this.logger = winston.createLogger({
            level: 'info',
            format: winston.format.combine(
              winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
              winston.format.printf(({ timestamp, level, message }) => {
                return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
              }),
            ),
            transports: [
              new winston.transports.DailyRotateFile({
                dirname: 'logs',
                filename: 'app-%DATE%.log',
                datePattern: 'YYYY-MM-DD',
                maxSize: '10m',
                maxFiles: '60d',
              }),
              new winston.transports.Console({
                format: winston.format.combine(
                  winston.format.colorize(),
                  winston.format.printf(({ level, message }) => {
                    return `${level}: ${message}`;
                  }),
                ),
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
      exports.FileLogger = FileLogger = __decorate(
        [(0, common_1.Injectable)(), __metadata('design:paramtypes', [])],
        FileLogger,
      );

      /***/
    },
    /* 107 */
    /***/ (module) => {
      module.exports = require('winston');

      /***/
    },
    /* 108 */
    /***/ (module) => {
      module.exports = require('winston-daily-rotate-file');

      /***/
    },
    /* 109 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(110), exports);

      /***/
    },
    /* 110 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.FilterListsModule = void 0;
      const common_1 = __webpack_require__(3);
      const filter_lists_controller_1 = __webpack_require__(111);
      const filter_lists_service_1 = __webpack_require__(113);
      let FilterListsModule = class FilterListsModule {};
      exports.FilterListsModule = FilterListsModule;
      exports.FilterListsModule = FilterListsModule = __decorate(
        [
          (0, common_1.Module)({
            controllers: [filter_lists_controller_1.FilterListsController],
            providers: [filter_lists_service_1.FilterListsService],
          }),
        ],
        FilterListsModule,
      );

      /***/
    },
    /* 111 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.FilterListsController = void 0;
      const common_1 = __webpack_require__(3);
      const swagger_1 = __webpack_require__(112);
      const filter_lists_service_1 = __webpack_require__(113);
      const filter_lists_dto_1 = __webpack_require__(114);
      const response_interceptor_1 = __webpack_require__(116);
      const auth_1 = __webpack_require__(118);
      let FilterListsController = class FilterListsController {
        constructor(filterListsService) {
          this.filterListsService = filterListsService;
        }
        async getFilterLists() {
          return this.filterListsService.getFilterLists();
        }
      };
      exports.FilterListsController = FilterListsController;
      __decorate(
        [
          (0, common_1.Get)(),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({ summary: 'Get admin list for filter' }),
          (0, swagger_1.ApiOkResponse)({
            type: filter_lists_dto_1.FilterListResponseDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description:
              'Return created manufacturers, subscriptions, and dealers admin name list for filters',
            type: filter_lists_dto_1.FilterListResponseDto,
          }),
          (0, response_interceptor_1.Response)(
            filter_lists_dto_1.FilterListResponseDto,
            'Admin name list fetched successfully',
          ),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata(
            'design:returntype',
            typeof (_b = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _b
              : Object,
          ),
        ],
        FilterListsController.prototype,
        'getFilterLists',
        null,
      );
      exports.FilterListsController = FilterListsController = __decorate(
        [
          (0, swagger_1.ApiTags)('Admin Name Filter List'),
          (0, swagger_1.ApiBearerAuth)(),
          (0, common_1.UseGuards)(auth_1.JwtGuard),
          (0, common_1.Controller)('admin-filter-list'),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof filter_lists_service_1.FilterListsService !==
                'undefined' && filter_lists_service_1.FilterListsService) ===
            'function'
              ? _a
              : Object,
          ]),
        ],
        FilterListsController,
      );

      /***/
    },
    /* 112 */
    /***/ (module) => {
      module.exports = require('@nestjs/swagger');

      /***/
    },
    /* 113 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.FilterListsService = void 0;
      const common_1 = __webpack_require__(3);
      const repository_1 = __webpack_require__(70);
      const repository_2 = __webpack_require__(70);
      const repository_3 = __webpack_require__(70);
      let FilterListsService = class FilterListsService {
        constructor(
          manufacturerRepository,
          subscriptionRepository,
          dealerRepository,
        ) {
          this.manufacturerRepository = manufacturerRepository;
          this.subscriptionRepository = subscriptionRepository;
          this.dealerRepository = dealerRepository;
        }
        async getFilterLists() {
          try {
            const [manufacturers, subscriptions, dealers] = await Promise.all([
              this.getManufacturerList(),
              this.getSubscriptionList(),
              this.getDealerList(),
            ]);
            return {
              manufacturers,
              subscriptions,
              dealers,
            };
          } catch (error) {
            console.error(error);
            throw error;
          }
        }
        async getManufacturerList() {
          const result = await this.manufacturerRepository
            .createQueryBuilder('manufacturer')
            .select('manufacturer.createdBy', 'createdBy')
            .andWhere('manufacturer.createdBy IS NOT NULL')
            .groupBy('manufacturer.createdBy')
            .getRawMany();
          return result.map((r) => r.createdBy);
        }
        async getSubscriptionList() {
          const result = await this.subscriptionRepository
            .createQueryBuilder('subscription')
            .select('subscription.createdBy', 'createdBy')
            .andWhere('subscription.createdBy IS NOT NULL')
            .groupBy('subscription.createdBy')
            .getRawMany();
          return result.map((r) => r.createdBy);
        }
        async getDealerList() {
          const result = await this.dealerRepository
            .createQueryBuilder('dealer')
            .select('dealer.createdBy', 'createdBy')
            .andWhere('dealer.createdBy IS NOT NULL')
            .groupBy('dealer.createdBy')
            .getRawMany();
          return result.map((r) => r.createdBy);
        }
      };
      exports.FilterListsService = FilterListsService;
      exports.FilterListsService = FilterListsService = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof repository_1.ManufacturerRepository !== 'undefined' &&
              repository_1.ManufacturerRepository) === 'function'
              ? _a
              : Object,
            typeof (_b =
              typeof repository_2.SubscriptionRepository !== 'undefined' &&
              repository_2.SubscriptionRepository) === 'function'
              ? _b
              : Object,
            typeof (_c =
              typeof repository_3.DealerRepository !== 'undefined' &&
              repository_3.DealerRepository) === 'function'
              ? _c
              : Object,
          ]),
        ],
        FilterListsService,
      );

      /***/
    },
    /* 114 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.FilterListResponseDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      class FilterListResponseDto {}
      exports.FilterListResponseDto = FilterListResponseDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)(),
          __metadata('design:type', Array),
        ],
        FilterListResponseDto.prototype,
        'manufacturers',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)(),
          __metadata('design:type', Array),
        ],
        FilterListResponseDto.prototype,
        'subscriptions',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)(),
          __metadata('design:type', Array),
        ],
        FilterListResponseDto.prototype,
        'dealers',
        void 0,
      );

      /***/
    },
    /* 115 */
    /***/ (module) => {
      module.exports = require('class-transformer');

      /***/
    },
    /* 116 */
    /***/ (__unused_webpack_module, exports, __webpack_require__) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.Response = Response;
      const common_1 = __webpack_require__(3);
      const rxjs_1 = __webpack_require__(117);
      const class_transformer_1 = __webpack_require__(115);
      function Response(responseDto = undefined, message = '') {
        return (0, common_1.UseInterceptors)(
          new ResponseInterceptor(responseDto, message),
        );
      }
      class ResponseInterceptor {
        constructor(responseDto, message) {
          this.responseDto = responseDto;
          this.message = message;
        }
        intercept(context, next) {
          return next.handle().pipe(
            (0, rxjs_1.map)((data) => {
              return {
                isError: false,
                message: this.message,
                data: this.responseDto
                  ? (0, class_transformer_1.plainToInstance)(
                      this.responseDto,
                      data,
                      {
                        excludeExtraneousValues: true,
                      },
                    )
                  : {},
              };
            }),
          );
        }
      }

      /***/
    },
    /* 117 */
    /***/ (module) => {
      module.exports = require('rxjs');

      /***/
    },
    /* 118 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(119), exports);
      __exportStar(__webpack_require__(121), exports);
      __exportStar(__webpack_require__(122), exports);

      /***/
    },
    /* 119 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __setModuleDefault =
        (this && this.__setModuleDefault) ||
        (Object.create
          ? function (o, v) {
              Object.defineProperty(o, 'default', {
                enumerable: true,
                value: v,
              });
            }
          : function (o, v) {
              o['default'] = v;
            });
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __importStar =
        (this && this.__importStar) ||
        (function () {
          var ownKeys = function (o) {
            ownKeys =
              Object.getOwnPropertyNames ||
              function (o) {
                var ar = [];
                for (var k in o)
                  if (Object.prototype.hasOwnProperty.call(o, k))
                    ar[ar.length] = k;
                return ar;
              };
            return ownKeys(o);
          };
          return function (mod) {
            if (mod && mod.__esModule) return mod;
            var result = {};
            if (mod != null)
              for (var k = ownKeys(mod), i = 0; i < k.length; i++)
                if (k[i] !== 'default') __createBinding(result, mod, k[i]);
            __setModuleDefault(result, mod);
            return result;
          };
        })();
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.JwtGuard = void 0;
      const common_1 = __webpack_require__(3);
      const config_1 = __webpack_require__(5);
      const jwt = __importStar(__webpack_require__(120));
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
          } catch (error) {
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
      exports.JwtGuard = JwtGuard = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof config_1.ConfigService !== 'undefined' &&
              config_1.ConfigService) === 'function'
              ? _a
              : Object,
          ]),
        ],
        JwtGuard,
      );

      /***/
    },
    /* 120 */
    /***/ (module) => {
      module.exports = require('jsonwebtoken');

      /***/
    },
    /* 121 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __setModuleDefault =
        (this && this.__setModuleDefault) ||
        (Object.create
          ? function (o, v) {
              Object.defineProperty(o, 'default', {
                enumerable: true,
                value: v,
              });
            }
          : function (o, v) {
              o['default'] = v;
            });
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __importStar =
        (this && this.__importStar) ||
        (function () {
          var ownKeys = function (o) {
            ownKeys =
              Object.getOwnPropertyNames ||
              function (o) {
                var ar = [];
                for (var k in o)
                  if (Object.prototype.hasOwnProperty.call(o, k))
                    ar[ar.length] = k;
                return ar;
              };
            return ownKeys(o);
          };
          return function (mod) {
            if (mod && mod.__esModule) return mod;
            var result = {};
            if (mod != null)
              for (var k = ownKeys(mod), i = 0; i < k.length; i++)
                if (k[i] !== 'default') __createBinding(result, mod, k[i]);
            __setModuleDefault(result, mod);
            return result;
          };
        })();
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.JwtService = void 0;
      const common_1 = __webpack_require__(3);
      const config_1 = __webpack_require__(5);
      const jwt = __importStar(__webpack_require__(120));
      let JwtService = class JwtService {
        constructor(configService) {
          this.configService = configService;
          this.secret = this.configService.get('tokens.jwt.secret');
          this.expiresIn = this.configService.get('tokens.jwt.expiresIn');
          this.passwordResetExpiryMinutes =
            this.configService.get('passwordReset.expiryMinutes') ?? 15;
        }
        sign(payload) {
          return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
        }
        signResetToken(payload) {
          return jwt.sign(
            { ...payload, purpose: 'password-reset' },
            this.secret,
            { expiresIn: `${this.passwordResetExpiryMinutes}m` },
          );
        }
        verifyResetToken(token) {
          const decoded = jwt.verify(token, this.secret);
          if (decoded.purpose !== 'password-reset') {
            throw new Error('Invalid token purpose');
          }
          return decoded;
        }
        signSetupToken(payload) {
          return jwt.sign(
            { ...payload, purpose: 'first-time-setup' },
            this.secret,
            { expiresIn: '10m' },
          );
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
      exports.JwtService = JwtService = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof config_1.ConfigService !== 'undefined' &&
              config_1.ConfigService) === 'function'
              ? _a
              : Object,
          ]),
        ],
        JwtService,
      );

      /***/
    },
    /* 122 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __setModuleDefault =
        (this && this.__setModuleDefault) ||
        (Object.create
          ? function (o, v) {
              Object.defineProperty(o, 'default', {
                enumerable: true,
                value: v,
              });
            }
          : function (o, v) {
              o['default'] = v;
            });
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __importStar =
        (this && this.__importStar) ||
        (function () {
          var ownKeys = function (o) {
            ownKeys =
              Object.getOwnPropertyNames ||
              function (o) {
                var ar = [];
                for (var k in o)
                  if (Object.prototype.hasOwnProperty.call(o, k))
                    ar[ar.length] = k;
                return ar;
              };
            return ownKeys(o);
          };
          return function (mod) {
            if (mod && mod.__esModule) return mod;
            var result = {};
            if (mod != null)
              for (var k = ownKeys(mod), i = 0; i < k.length; i++)
                if (k[i] !== 'default') __createBinding(result, mod, k[i]);
            __setModuleDefault(result, mod);
            return result;
          };
        })();
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SyncApiKeyGuard = void 0;
      const common_1 = __webpack_require__(3);
      const config_1 = __webpack_require__(5);
      const crypto = __importStar(__webpack_require__(123));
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
            throw new common_1.UnauthorizedException(
              'Sync API key is not configured',
            );
          }
          const keyFromRequest = Buffer.from(apiKey);
          const configuredKey = Buffer.from(configuredApiKey);
          if (
            keyFromRequest.length !== configuredKey.length ||
            !crypto.timingSafeEqual(keyFromRequest, configuredKey)
          ) {
            throw new common_1.UnauthorizedException('Invalid API key');
          }
          return true;
        }
      };
      exports.SyncApiKeyGuard = SyncApiKeyGuard;
      exports.SyncApiKeyGuard = SyncApiKeyGuard = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof config_1.ConfigService !== 'undefined' &&
              config_1.ConfigService) === 'function'
              ? _a
              : Object,
          ]),
        ],
        SyncApiKeyGuard,
      );

      /***/
    },
    /* 123 */
    /***/ (module) => {
      module.exports = require('crypto');

      /***/
    },
    /* 124 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ManufacturerModule = void 0;
      const common_1 = __webpack_require__(3);
      const manufacturer_controller_1 = __webpack_require__(125);
      const manufacturer_service_1 = __webpack_require__(127);
      const email_1 = __webpack_require__(129);
      let ManufacturerModule = class ManufacturerModule {};
      exports.ManufacturerModule = ManufacturerModule;
      exports.ManufacturerModule = ManufacturerModule = __decorate(
        [
          (0, common_1.Module)({
            imports: [email_1.EmailModule],
            controllers: [manufacturer_controller_1.ManufacturerController],
            providers: [manufacturer_service_1.ManufacturerService],
          }),
        ],
        ManufacturerModule,
      );

      /***/
    },
    /* 125 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var __param =
        (this && this.__param) ||
        function (paramIndex, decorator) {
          return function (target, key) {
            decorator(target, key, paramIndex);
          };
        };
      var _a,
        _b,
        _c,
        _d,
        _e,
        _f,
        _g,
        _h,
        _j,
        _k,
        _l,
        _m,
        _o,
        _p,
        _q,
        _r,
        _s,
        _t,
        _u,
        _v;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ManufacturerController = void 0;
      const common_1 = __webpack_require__(3);
      const swagger_1 = __webpack_require__(112);
      const express_1 = __webpack_require__(126);
      const manufacturer_service_1 = __webpack_require__(127);
      const req_1 = __webpack_require__(136);
      const res_1 = __webpack_require__(147);
      const auth_1 = __webpack_require__(118);
      const response_interceptor_1 = __webpack_require__(116);
      const dto_1 = __webpack_require__(155);
      const interface_1 = __webpack_require__(30);
      let ManufacturerController = class ManufacturerController {
        constructor(manufacturerService) {
          this.manufacturerService = manufacturerService;
        }
        async create(dto, req) {
          return await this.manufacturerService.create(dto, req?.user?.name);
        }
        async findAll(query) {
          return await this.manufacturerService.findAll(query);
        }
        async getOrderConfig(manufacturerCode) {
          return await this.manufacturerService.getOrderConfig(
            manufacturerCode,
          );
        }
        async upsertOrderConfig(body, req) {
          return await this.manufacturerService.upsertOrderConfig(
            body,
            req?.user?.name,
          );
        }
        async findOne(code) {
          return await this.manufacturerService.findOne(code);
        }
        async exportToExcel(res) {
          res.set({
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Expose-Headers': 'content-disposition',
            'Access-Control-Allow-Headers':
              'Origin, X-Requested-With, Content-Type, Accept, Authorization',
          });
          return await this.manufacturerService.exportToExcel(res);
        }
        async toggleStatus(code, dto) {
          return await this.manufacturerService.toggleStatus(code, dto);
        }
        async update(code, dto) {
          return await this.manufacturerService.update(code, dto);
        }
        async bulkRemove(dto) {
          return await this.manufacturerService.bulkRemove(dto);
        }
        async remove(code) {
          return await this.manufacturerService.remove(code);
        }
        async getDetails(code) {
          return await this.manufacturerService.getManufacturerDetails(code);
        }
        async removeSubscription(code, subCode) {
          return await this.manufacturerService.removeSubscription(
            code,
            subCode,
          );
        }
        async listDealers(code, query) {
          return await this.manufacturerService.listDealers(code, query);
        }
        getDealerListForSelection(manufacturerCode) {
          return this.manufacturerService.getDealerListForSelection(
            manufacturerCode,
          );
        }
        async manageDealer(manufacturerCode, dto) {
          await this.manufacturerService.manageDealer(manufacturerCode, dto);
        }
      };
      exports.ManufacturerController = ManufacturerController;
      __decorate(
        [
          (0, common_1.Post)('add'),
          (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
          (0, swagger_1.ApiOperation)({ summary: 'Add manufacturer' }),
          (0, swagger_1.ApiOkResponse)({
            type: res_1.CreateManufacturerResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 201,
            description: 'Manufacturer created successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 409,
            description: 'Manufacturer with email/GST already exists',
          }),
          (0, response_interceptor_1.Response)(
            res_1.CreateManufacturerResDto,
            'Manufacturer created successfully',
          ),
          __param(0, (0, common_1.Body)()),
          __param(1, (0, common_1.Req)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_b =
              typeof req_1.CreateManufacturerReqDto !== 'undefined' &&
              req_1.CreateManufacturerReqDto) === 'function'
              ? _b
              : Object,
            typeof (_c =
              typeof interface_1.AuthRequest !== 'undefined' &&
              interface_1.AuthRequest) === 'function'
              ? _c
              : Object,
          ]),
          __metadata(
            'design:returntype',
            typeof (_d = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _d
              : Object,
          ),
        ],
        ManufacturerController.prototype,
        'create',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)(),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'List manufacturers with search, filter and pagination',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: [res_1.GetManufacturerResDto],
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'List of manufacturers',
          }),
          __param(0, (0, common_1.Query)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_e =
              typeof req_1.ListManufacturerReqDto !== 'undefined' &&
              req_1.ListManufacturerReqDto) === 'function'
              ? _e
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        ManufacturerController.prototype,
        'findAll',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)(':manufacturerCode/order-config'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Get order configuration by manufacturer code',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: res_1.GetOrderConfigResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Order configuration not found',
          }),
          (0, response_interceptor_1.Response)(
            res_1.GetOrderConfigResDto,
            'Order configuration fetched successfully',
          ),
          __param(0, (0, common_1.Param)('manufacturerCode')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata(
            'design:returntype',
            typeof (_f = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _f
              : Object,
          ),
        ],
        ManufacturerController.prototype,
        'getOrderConfig',
        null,
      );
      __decorate(
        [
          (0, common_1.Put)('order-config'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Create or update order configuration',
          }),
          (0, swagger_1.ApiOkResponse)({
            description: 'Order configuration upserted successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Manufacturer not found',
          }),
          (0, response_interceptor_1.Response)(
            res_1.GetOrderConfigResDto,
            'Order configuration upserted successfully',
          ),
          __param(0, (0, common_1.Body)()),
          __param(1, (0, common_1.Req)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_g =
              typeof req_1.UpsertOrderConfigReqDto !== 'undefined' &&
              req_1.UpsertOrderConfigReqDto) === 'function'
              ? _g
              : Object,
            typeof (_h =
              typeof interface_1.AuthRequest !== 'undefined' &&
              interface_1.AuthRequest) === 'function'
              ? _h
              : Object,
          ]),
          __metadata(
            'design:returntype',
            typeof (_j = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _j
              : Object,
          ),
        ],
        ManufacturerController.prototype,
        'upsertOrderConfig',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)(':code'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Get manufacturer by code',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: res_1.GetManufacturerResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Manufacturer fetched successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Manufacturer not found',
          }),
          (0, response_interceptor_1.Response)(
            res_1.GetManufacturerResDto,
            'Manufacturer fetched successfully',
          ),
          __param(0, (0, common_1.Param)('code')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata(
            'design:returntype',
            typeof (_k = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _k
              : Object,
          ),
        ],
        ManufacturerController.prototype,
        'findOne',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)('excel/export'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Export manufacturer list Excel sheet',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Excel file downloaded',
          }),
          __param(0, (0, common_1.Res)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_l =
              typeof express_1.Response !== 'undefined' &&
              express_1.Response) === 'function'
              ? _l
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        ManufacturerController.prototype,
        'exportToExcel',
        null,
      );
      __decorate(
        [
          (0, common_1.Patch)('/update-status/:code'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Active/InActive manufacturer',
          }),
          (0, swagger_1.ApiParam)({
            name: 'code',
            description: 'Manufacturer code',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: res_1.UpdateStatusResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Status updated successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Manufacturer not found',
          }),
          (0, response_interceptor_1.Response)(
            res_1.UpdateStatusResDto,
            'Manufacturer status updated successfully',
          ),
          __param(0, (0, common_1.Param)('code')),
          __param(1, (0, common_1.Body)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            String,
            typeof (_m =
              typeof req_1.ToggleStatusReqDto !== 'undefined' &&
              req_1.ToggleStatusReqDto) === 'function'
              ? _m
              : Object,
          ]),
          __metadata(
            'design:returntype',
            typeof (_o = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _o
              : Object,
          ),
        ],
        ManufacturerController.prototype,
        'toggleStatus',
        null,
      );
      __decorate(
        [
          (0, common_1.Patch)(':code'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({ summary: 'Edit manufacturer' }),
          (0, swagger_1.ApiParam)({
            name: 'code',
            description: 'Manufacturer code',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: res_1.UpdateManufacturerResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Manufacturer updated successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Manufacturer not found',
          }),
          (0, swagger_1.ApiResponse)({
            status: 409,
            description: 'Manufacturer with email/GST already exists',
          }),
          (0, response_interceptor_1.Response)(
            res_1.UpdateManufacturerResDto,
            'Manufacturer updated successfully',
          ),
          __param(0, (0, common_1.Param)('code')),
          __param(1, (0, common_1.Body)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            String,
            typeof (_p =
              typeof req_1.UpdateManufacturerReqDto !== 'undefined' &&
              req_1.UpdateManufacturerReqDto) === 'function'
              ? _p
              : Object,
          ]),
          __metadata(
            'design:returntype',
            typeof (_q = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _q
              : Object,
          ),
        ],
        ManufacturerController.prototype,
        'update',
        null,
      );
      __decorate(
        [
          (0, common_1.Delete)('delete-bulk'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Delete multiple manufacturers by codes',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: dto_1.EmptyResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Manufacturers deleted successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'No manufacturers found with provided codes',
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'Selected manufacturer deleted successfully',
          ),
          __param(0, (0, common_1.Body)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_r =
              typeof req_1.BulkDeleteReqDto !== 'undefined' &&
              req_1.BulkDeleteReqDto) === 'function'
              ? _r
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        ManufacturerController.prototype,
        'bulkRemove',
        null,
      );
      __decorate(
        [
          (0, common_1.Delete)(':code'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Delete single manufacturer',
          }),
          (0, swagger_1.ApiParam)({
            name: 'code',
            description: 'Manufacturer code',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: dto_1.EmptyResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Manufacturer deleted successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Manufacturer not found',
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'Manufacturer deleted successfully',
          ),
          __param(0, (0, common_1.Param)('code')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata('design:returntype', Promise),
        ],
        ManufacturerController.prototype,
        'remove',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)('details/:code'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Manufacturer details with subscription and dealer count',
          }),
          (0, swagger_1.ApiParam)({
            name: 'code',
            description: 'Manufacturer code',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: res_1.GetManufacturerDetailsResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Manufacturer details with counts',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Manufacturer not found',
          }),
          (0, response_interceptor_1.Response)(
            res_1.GetManufacturerDetailsResDto,
            'Manufacturer details fetched successfully',
          ),
          __param(0, (0, common_1.Param)('code')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata(
            'design:returntype',
            typeof (_s = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _s
              : Object,
          ),
        ],
        ManufacturerController.prototype,
        'getDetails',
        null,
      );
      __decorate(
        [
          (0, common_1.Delete)('details/:code/delete-subscription/:subCode'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Delete single subscription for particular manufacturer',
          }),
          (0, swagger_1.ApiParam)({
            name: 'code',
            description: 'Manufacturer code',
          }),
          (0, swagger_1.ApiParam)({
            name: 'subCode',
            description: 'Subscription code',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Subscription deleted successfully',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: dto_1.EmptyResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Subscription not found',
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'Subscription deleted successfully',
          ),
          __param(0, (0, common_1.Param)('code')),
          __param(1, (0, common_1.Param)('subCode')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String, String]),
          __metadata('design:returntype', Promise),
        ],
        ManufacturerController.prototype,
        'removeSubscription',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)('details/dealer/:code'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'List dealers with search, filter and pagination',
          }),
          (0, swagger_1.ApiParam)({
            name: 'code',
            description: 'Manufacturer code',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'List of dealers',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Manufacturer not found',
          }),
          __param(0, (0, common_1.Param)('code')),
          __param(1, (0, common_1.Query)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            String,
            typeof (_t =
              typeof req_1.ListDealerReqDto !== 'undefined' &&
              req_1.ListDealerReqDto) === 'function'
              ? _t
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        ManufacturerController.prototype,
        'listDealers',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)(':manufacturerCode/dealers/list'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Dealer list for manage manufacturer',
          }),
          (0, swagger_1.ApiParam)({
            name: 'manufacturerCode',
            description: 'Manufacturer Code',
            type: String,
            required: true,
          }),
          (0, swagger_1.ApiOkResponse)({
            description:
              'List of accessible and unaccessed dealers for a manufacturer',
            type: res_1.ManageDealerResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Manufacturer not found',
          }),
          (0, response_interceptor_1.Response)(
            res_1.ManageDealerResDto,
            'Dealers list fetched successfully',
          ),
          __param(0, (0, common_1.Param)('manufacturerCode')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata(
            'design:returntype',
            typeof (_u = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _u
              : Object,
          ),
        ],
        ManufacturerController.prototype,
        'getDealerListForSelection',
        null,
      );
      __decorate(
        [
          (0, common_1.Patch)(':manufacturerCode/manage-dealer'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Manage dealer for particular manufacturer',
          }),
          (0, swagger_1.ApiParam)({
            name: 'manufacturerCode',
            description: 'Manufacturer Code',
            required: true,
            type: String,
          }),
          (0, swagger_1.ApiOkResponse)({
            type: dto_1.EmptyResDto,
            description: 'Dealers assigned to manufacturer successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Manufacturer not found',
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'Dealers assigned to manufacturer successfully',
          ),
          __param(0, (0, common_1.Param)('manufacturerCode')),
          __param(1, (0, common_1.Body)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            String,
            typeof (_v =
              typeof req_1.ManageDealerReqDto !== 'undefined' &&
              req_1.ManageDealerReqDto) === 'function'
              ? _v
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        ManufacturerController.prototype,
        'manageDealer',
        null,
      );
      exports.ManufacturerController = ManufacturerController = __decorate(
        [
          (0, swagger_1.ApiTags)('Manufacturer Management'),
          (0, swagger_1.ApiBearerAuth)(),
          (0, common_1.UseGuards)(auth_1.JwtGuard),
          (0, common_1.Controller)('manufacturer'),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof manufacturer_service_1.ManufacturerService !==
                'undefined' && manufacturer_service_1.ManufacturerService) ===
            'function'
              ? _a
              : Object,
          ]),
        ],
        ManufacturerController,
      );

      /***/
    },
    /* 126 */
    /***/ (module) => {
      module.exports = require('express');

      /***/
    },
    /* 127 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f, _g;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ManufacturerService = void 0;
      const common_1 = __webpack_require__(3);
      const config_1 = __webpack_require__(5);
      const exceljs_1 = __webpack_require__(128);
      const repository_1 = __webpack_require__(70);
      const email_1 = __webpack_require__(129);
      const admin_email_template_utility_1 = __webpack_require__(133);
      const typeorm_1 = __webpack_require__(28);
      const enum_1 = __webpack_require__(7);
      let ManufacturerService = class ManufacturerService {
        constructor(
          manufacturerRepository,
          subscriptionRepository,
          dealerRepository,
          orderConfigRepository,
          emailService,
          configService,
          dealerRequestRepository,
        ) {
          this.manufacturerRepository = manufacturerRepository;
          this.subscriptionRepository = subscriptionRepository;
          this.dealerRepository = dealerRepository;
          this.orderConfigRepository = orderConfigRepository;
          this.emailService = emailService;
          this.configService = configService;
          this.dealerRequestRepository = dealerRequestRepository;
        }
        async exportToExcel(res) {
          try {
            const manufacturers = await this.manufacturerRepository.find({
              order: { createdAt: 'DESC' },
            });
            const workbook = new exceljs_1.Workbook();
            const worksheet = workbook.addWorksheet('Manufacturers');
            worksheet.columns = [
              { header: 'SR. NO.', key: 'srNo', width: 10 },
              { header: 'CODE', key: 'code', width: 20 },
              { header: 'MANUFACTURER NAME', key: 'name', width: 30 },
              { header: 'GST NO.', key: 'gst', width: 20 },
              { header: 'ADDRESS', key: 'address', width: 30 },
              { header: 'MOBILE NO.', key: 'mobile', width: 15 },
              { header: 'CONTACT PERSON', key: 'contactPerson', width: 20 },
              { header: 'WHATSAPP NO.', key: 'whatsapp', width: 15 },
              { header: 'LOGIN EMAIL', key: 'email', width: 25 },
              { header: 'STATUS', key: 'status', width: 15 },
              { header: 'CREATED AT', key: 'createdAt', width: 20 },
              { header: 'CREATED BY', key: 'createdBy', width: 20 },
            ];
            manufacturers.forEach((m, index) => {
              worksheet.addRow({
                srNo: index + 1,
                code: m.manufacturerCode,
                name: m.manufacturerName,
                gst: m.gstNumber,
                address: m.address || '-',
                mobile: m.mobileNumber,
                contactPerson: m.contactPerson || '-',
                whatsapp: m.whatsappNumber || '-',
                email: m.email,
                status: m.isActive ? 'ACTIVE' : 'INACTIVE',
                createdAt: m.createdAt
                  ? new Date(m.createdAt).toISOString().split('T')[0]
                  : '-',
                createdBy: m.createdBy || '-',
              });
            });
            res.setHeader(
              'Content-Type',
              'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            );
            res.setHeader(
              'Content-Disposition',
              'attachment; filename=' + 'manufacturers.xlsx',
            );
            await workbook.xlsx.write(res);
            res.end();
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async generateManufacturerCode(name) {
          let prefix = '';
          const words = name.trim().split(/\s+/);
          if (words.length > 1) {
            prefix = `${words[0][0].toUpperCase()}${words[1][0].toUpperCase()}`;
          } else {
            prefix = name.substring(0, 2).toUpperCase();
          }
          const lastManufacturer = await this.manufacturerRepository.findOne({
            where: { manufacturerCode: (0, typeorm_1.Like)(`${prefix}%`) },
            order: { manufacturerCode: 'DESC' },
          });
          let counter = 1;
          if (lastManufacturer) {
            const lastCode = lastManufacturer.manufacturerCode;
            const lastCounterStr = lastCode.replace(prefix, '');
            const lastCounter = parseInt(lastCounterStr, 10);
            if (!isNaN(lastCounter)) {
              counter = lastCounter + 1;
            }
          }
          const counterStr = counter.toString().padStart(4, '0');
          return `${prefix}${counterStr}`;
        }
        async checkUniqueness(dto, currentCode) {
          const manConditions = [];
          if (dto?.email) manConditions.push({ email: dto?.email });
          if (dto?.mobileNumber)
            manConditions.push({ mobileNumber: dto?.mobileNumber });
          if (dto?.whatsappNumber)
            manConditions.push({ whatsappNumber: dto?.whatsappNumber });
          if (dto?.gstNumber && dto?.gstNumber?.trim() !== '') {
            if (dto?.gstNumber !== 'URP') {
              manConditions.push({ gstNumber: dto?.gstNumber });
            }
          }
          if (manConditions && manConditions?.length > 0) {
            const existingMan = await this.manufacturerRepository.findOne({
              where: manConditions,
            });
            if (existingMan && existingMan.manufacturerCode !== currentCode) {
              if (dto?.email && existingMan.email === dto?.email)
                throw new common_1.ConflictException(
                  'Manufacturer with this email already exists',
                );
              if (dto?.gstNumber && dto?.gstNumber?.trim() !== '') {
                if (
                  dto?.gstNumber !== 'URP' &&
                  existingMan.gstNumber === dto?.gstNumber
                )
                  throw new common_1.ConflictException(
                    'Manufacturer with this GST number already exists',
                  );
              }
              if (
                dto?.whatsappNumber &&
                existingMan.whatsappNumber === dto?.whatsappNumber
              )
                throw new common_1.ConflictException(
                  'Manufacturer with this Whatsapp number already exists',
                );
              if (
                dto?.mobileNumber &&
                existingMan.mobileNumber === dto?.mobileNumber
              )
                throw new common_1.ConflictException(
                  'Manufacturer with this mobile number already exists',
                );
            }
          }
        }
        validateWhatsappNumbers(dto) {
          const numbers = [
            dto.whatsappNumber,
            dto.whatsappNumber2,
            dto.whatsappNumber3,
            dto.whatsappNumber4,
            dto.whatsappNumber5,
            dto.whatsappNumber6,
            dto.whatsappNumber7,
            dto.whatsappNumber8,
            dto.whatsappNumber9,
            dto.whatsappNumber10,
          ]
            .filter((num) => typeof num === 'string' && num.trim() !== '')
            .map((num) => num.trim());
          const seen = new Set();
          const duplicates = new Set();
          for (const num of numbers) {
            if (seen.has(num)) {
              duplicates.add(num);
            } else {
              seen.add(num);
            }
          }
          if (duplicates.size > 0) {
            throw new common_1.ConflictException(
              `Duplicate WhatsApp numbers: ${[...duplicates].join(', ')}`,
            );
          }
        }
        isValidDate(dateString) {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return false;
          const [year, month, day] = dateString.split('-').map(Number);
          const date = new Date(year, month - 1, day);
          return (
            date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day
          );
        }
        async create(dto, createdBy) {
          try {
            this.validateWhatsappNumbers(dto);
            await this.checkUniqueness(dto);
            dto.gstNumber = dto.gstNumber?.trim() === '' ? null : dto.gstNumber;
            const manufacturer = this.manufacturerRepository.create({
              manufacturerCode: await this.generateManufacturerCode(
                dto?.manufacturerName,
              ),
              ...dto,
              createdBy: createdBy,
            });
            const savedManufacturer =
              await this.manufacturerRepository.save(manufacturer);
            const DEFAULT_ORDER_CONFIG = {
              itemName: { label: 'Item Name', isActive: true },
              quantity: { label: 'Quantity', isActive: true },
              rate: { label: 'Rate', isActive: true },
              party: { label: 'Party', isActive: true },
              company: { label: 'Company', isActive: true },
              orderRefNo: { label: 'Order Ref No', isActive: false },
              partyGroup: { label: 'Party Group', isActive: false },
              address: { label: 'Address', isActive: false },
              lotNo: { label: 'Lot No', isActive: false },
              grade: { label: 'Grade', isActive: false },
              subGrade: { label: 'Sub Grade', isActive: false },
              pieceBox: { label: 'Pieces Box', isActive: false },
              copsCheese: { label: 'Cops Cheese', isActive: false },
              remark: { label: 'Remark', isActive: false },
              design: { label: 'Design', isActive: false },
              colour: { label: 'Colour', isActive: false },
              shade: { label: 'Shade', isActive: false },
              ends: { label: 'Ends', isActive: false },
              width: { label: 'Width', isActive: false },
              length: { label: 'Length', isActive: false },
            };
            await this.orderConfigRepository.save(
              this.orderConfigRepository.create({
                ...DEFAULT_ORDER_CONFIG,
                manufacturerCode: savedManufacturer.manufacturerCode,
                createdBy: createdBy,
              }),
            );
            const loginUrl = this.configService.get(
              'passwordReset.manufacturerFrontendUrl',
            );
            const html = await (0,
            admin_email_template_utility_1.renderTemplate)(
              'manufacturer-credentials',
              {
                manufacturerName: savedManufacturer.manufacturerName,
                email: savedManufacturer.email,
                password: dto.password,
                loginUrl,
              },
            );
            await this.emailService.sendMail({
              to: savedManufacturer.email,
              subject: 'Your DMS Account Credentials',
              html,
            });
            return savedManufacturer;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async findAll(query) {
          try {
            const {
              search,
              isActive,
              page = 1,
              limit = 10,
              sortBy = 'createdAt',
              sortOrder = 'DESC',
              createdBy,
              startDate,
              endDate,
            } = query;
            if (startDate && !this.isValidDate(startDate)) {
              throw new common_1.UnprocessableEntityException(
                'startDate must be a valid date in YYYY-MM-DD format',
              );
            }
            if (endDate && !this.isValidDate(endDate)) {
              throw new common_1.UnprocessableEntityException(
                'endDate must be a valid date in YYYY-MM-DD format',
              );
            }
            const queryBuilder =
              this.manufacturerRepository.createQueryBuilder('manufacturer');
            queryBuilder.select([
              'manufacturer.manufacturerCode',
              'manufacturer.manufacturerName',
              'manufacturer.gstNumber',
              'manufacturer.address',
              'manufacturer.mobileNumber',
              'manufacturer.contactPerson',
              'manufacturer.whatsappNumber',
              'manufacturer.email',
              'manufacturer.isActive',
              'manufacturer.createdBy',
              'manufacturer.createdAt',
            ]);
            if (
              search &&
              search?.length > 0 &&
              search !== 'undefined' &&
              search !== 'null'
            ) {
              const searchableFields = [
                'manufacturerName',
                'manufacturerCode',
                'gstNumber',
                'address',
                'mobileNumber',
                'contactPerson',
                'whatsappNumber',
                'email',
              ];
              const whereClauses = searchableFields
                .map(
                  (field) => `LOWER(manufacturer.${field}) LIKE LOWER(:search)`,
                )
                .join(' OR ');
              queryBuilder.andWhere(`(${whereClauses})`, {
                search: `%${search}%`,
              });
            }
            if (
              createdBy &&
              createdBy?.length > 0 &&
              createdBy !== 'undefined' &&
              createdBy !== 'null'
            ) {
              const whereMethod = search ? 'andWhere' : 'where';
              queryBuilder[whereMethod]('manufacturer.createdBy = :createdBy', {
                createdBy,
              });
            }
            if (isActive !== undefined && isActive !== null) {
              const whereMethod = search || createdBy ? 'andWhere' : 'where';
              queryBuilder[whereMethod]('manufacturer.isActive = :isActive', {
                isActive,
              });
            }
            if (startDate || endDate) {
              const formattedStartDate = `${startDate} 00:00:00`;
              const formattedEndDate = `${endDate} 23:59:59`;
              const whereMethod = search || createdBy ? 'andWhere' : 'where';
              if (startDate && endDate) {
                queryBuilder[whereMethod](
                  'manufacturer.createdAt BETWEEN :startDate AND :endDate',
                  { startDate: formattedStartDate, endDate: formattedEndDate },
                );
              } else if (startDate) {
                queryBuilder[whereMethod](
                  'manufacturer.createdAt >= :startDate',
                  {
                    startDate: formattedStartDate,
                  },
                );
              } else if (endDate) {
                queryBuilder[whereMethod](
                  'manufacturer.createdAt <= :endDate',
                  {
                    endDate: formattedEndDate,
                  },
                );
              }
            }
            queryBuilder.orderBy(`manufacturer.${sortBy}`, sortOrder);
            queryBuilder.skip((page - 1) * limit).take(limit);
            const [data, total] = await queryBuilder.getManyAndCount();
            return {
              isError: false,
              message: 'List of manufacturers fetched successfully',
              data,
              meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
              },
            };
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async findOne(code) {
          try {
            const manufacturer = await this.manufacturerRepository.findOne({
              where: { manufacturerCode: code },
            });
            if (!manufacturer) {
              throw new common_1.NotFoundException('Manufacturer not found');
            }
            return manufacturer;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async update(code, dto) {
          try {
            const manufacturer = await this.manufacturerRepository.findOne({
              where: { manufacturerCode: code },
            });
            if (!manufacturer) {
              throw new common_1.NotFoundException('Manufacturer not found');
            }
            this.validateWhatsappNumbers(dto);
            await this.checkUniqueness(dto, code);
            if (dto.email && dto.email !== manufacturer.email) {
              manufacturer.isEmailVerified = false;
            }
            const updatedManufacturer = this.manufacturerRepository.merge(
              manufacturer,
              dto,
            );
            return await this.manufacturerRepository.save(updatedManufacturer);
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async toggleStatus(code, dto) {
          try {
            const manufacturer = await this.manufacturerRepository.findOne({
              where: { manufacturerCode: code },
            });
            if (!manufacturer) {
              throw new common_1.NotFoundException('Manufacturer not found');
            }
            manufacturer.isActive = dto.isActive;
            const updatedManufacturer =
              await this.manufacturerRepository.save(manufacturer);
            return {
              manufacturerCode: updatedManufacturer.manufacturerCode,
              isActive: updatedManufacturer.isActive,
            };
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async remove(code) {
          try {
            const manufacturer = await this.manufacturerRepository.findOne({
              where: { manufacturerCode: code },
            });
            if (!manufacturer) {
              throw new common_1.NotFoundException('Manufacturer not found');
            }
            if (
              manufacturer.subscriptionsCodes &&
              manufacturer.subscriptionsCodes.length > 0
            ) {
              throw new common_1.ConflictException(
                'Deletion not allowed. Manufacturer has active subscriptions.',
              );
            }
            await this.manufacturerRepository.remove(manufacturer);
            return;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async bulkRemove(dto) {
          try {
            const manufacturers = await this.manufacturerRepository.find({
              where: { manufacturerCode: (0, typeorm_1.In)(dto.codes) },
            });
            if (manufacturers.length === 0) {
              throw new common_1.NotFoundException(
                'No manufacturers found with the provided codes',
              );
            }
            for (const manufacturer of manufacturers) {
              if (
                manufacturer.subscriptionsCodes &&
                manufacturer.subscriptionsCodes.length > 0
              ) {
                throw new common_1.ConflictException(
                  `Deletion not allowed. Manufacturer ${manufacturer.manufacturerCode} has active subscriptions.`,
                );
              }
            }
            await this.manufacturerRepository.remove(manufacturers);
            return;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async getManufacturerDetails(code) {
          try {
            const manufacturer = await this.manufacturerRepository.findOne({
              where: { manufacturerCode: code },
            });
            if (!manufacturer) {
              throw new common_1.NotFoundException('Manufacturer not found');
            }
            const [activeSubscriptions, inactiveSubscriptions] =
              await Promise.all([
                this.subscriptionRepository.count({
                  where: { manufacturerCode: code, isActive: true },
                }),
                this.subscriptionRepository.count({
                  where: { manufacturerCode: code, isActive: false },
                }),
              ]);
            let activeDealers = 0;
            let inactiveDealers = 0;
            if (manufacturer.dealerCodes?.length) {
              [activeDealers, inactiveDealers] = await Promise.all([
                this.dealerRepository.count({
                  where: {
                    dealerCode: (0, typeorm_1.In)(manufacturer.dealerCodes),
                    isActive: true,
                  },
                }),
                this.dealerRepository.count({
                  where: {
                    dealerCode: (0, typeorm_1.In)(manufacturer.dealerCodes),
                    isActive: false,
                  },
                }),
              ]);
            }
            return {
              manufacturerName: manufacturer?.manufacturerName,
              manufacturerCode: manufacturer?.manufacturerCode,
              address: manufacturer?.address,
              mobileNumber: manufacturer?.mobileNumber,
              whatsappNumber: manufacturer?.whatsappNumber,
              email: manufacturer?.email,
              activeSubscriptions,
              inactiveSubscriptions,
              activeDealers,
              inactiveDealers,
            };
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async removeSubscription(manufacturerCode, subscriptionCode) {
          const deleteResult = await this.subscriptionRepository.delete({
            subscriptionCode,
            manufacturerCode,
          });
          if (deleteResult.affected === 0) {
            throw new common_1.NotFoundException('Subscription not found');
          }
          const manufacturer = await this.manufacturerRepository.findOne({
            where: { manufacturerCode },
            select: ['manufacturerCode', 'subscriptionsCodes'],
          });
          if (manufacturer?.subscriptionsCodes?.length) {
            await this.manufacturerRepository.update(
              { manufacturerCode },
              {
                subscriptionsCodes: manufacturer.subscriptionsCodes.filter(
                  (code) => code !== subscriptionCode,
                ),
              },
            );
          }
          return;
        }
        async listDealers(manufacturerCode, query) {
          try {
            const manufacturer = await this.manufacturerRepository.findOne({
              where: { manufacturerCode },
              select: ['manufacturerCode', 'dealerCodes'],
            });
            if (!manufacturer) {
              throw new common_1.NotFoundException('Manufacturer not found');
            }
            const {
              search,
              createdBy,
              startDate,
              endDate,
              page = 1,
              limit = 10,
              sortBy = 'createdAt',
              sortOrder = 'DESC',
            } = query;
            if (startDate && !this.isValidDate(startDate)) {
              throw new common_1.UnprocessableEntityException(
                'startDate must be a valid date in YYYY-MM-DD format',
              );
            }
            if (endDate && !this.isValidDate(endDate)) {
              throw new common_1.UnprocessableEntityException(
                'endDate must be a valid date in YYYY-MM-DD format',
              );
            }
            const approvedDealerCodes = manufacturer.dealerCodes || [];
            const dealerRequests = await this.dealerRequestRepository.find({
              where: {
                manufacturerCode,
                status: enum_1.DealerStatusEnum.PENDING,
              },
              select: ['dealerCode', 'status'],
            });
            const pendingDealerCodes = dealerRequests.map(
              (dr) => dr.dealerCode,
            );
            const allDealerCodes = [
              ...new Set([...approvedDealerCodes, ...pendingDealerCodes]),
            ];
            if (allDealerCodes.length === 0) {
              return {
                isError: false,
                message:
                  'List of dealers fetched successfully for this manufacturer',
                data: [],
                meta: {
                  total: 0,
                  page,
                  limit,
                  totalPages: 0,
                },
              };
            }
            const requestStatusMap = new Map();
            approvedDealerCodes.forEach((code) => {
              requestStatusMap.set(code, enum_1.DealerStatusEnum.APPROVED);
            });
            dealerRequests.forEach((dr) => {
              requestStatusMap.set(dr.dealerCode, dr.status);
            });
            const queryBuilder =
              this.dealerRepository.createQueryBuilder('dealer');
            queryBuilder.select([
              'dealer.dealerCode',
              'dealer.dealerName',
              'dealer.gstNumber',
              'dealer.address',
              'dealer.mobileNumber',
              'dealer.contactPerson',
              'dealer.whatsappNumber',
              'dealer.email',
              'dealer.isActive',
              'dealer.createdBy',
              'dealer.createdAt',
            ]);
            queryBuilder.where('dealer.dealerCode IN (:...dealerCodes)', {
              dealerCodes: allDealerCodes,
            });
            if (
              search &&
              search.length > 0 &&
              search !== 'undefined' &&
              search !== 'null'
            ) {
              queryBuilder.andWhere(
                '(LOWER(dealer.dealerName) LIKE LOWER(:search) OR LOWER(dealer.dealerCode) LIKE LOWER(:search))',
                { search: `%${search}%` },
              );
            }
            if (
              createdBy &&
              createdBy.length > 0 &&
              createdBy !== 'undefined' &&
              createdBy !== 'null'
            ) {
              queryBuilder.andWhere('dealer.createdBy = :createdBy', {
                createdBy,
              });
            }
            if (startDate && endDate) {
              const formattedStartDate = `${startDate} 00:00:00`;
              const formattedEndDate = `${endDate} 23:59:59`;
              queryBuilder.andWhere(
                'dealer.createdAt BETWEEN :startDate AND :endDate',
                {
                  startDate: formattedStartDate,
                  endDate: formattedEndDate,
                },
              );
            } else if (startDate) {
              const formattedStartDate = `${startDate} 00:00:00`;
              queryBuilder.andWhere('dealer.createdAt >= :startDate', {
                startDate: formattedStartDate,
              });
            } else if (endDate) {
              const formattedEndDate = `${endDate} 23:59:59`;
              queryBuilder.andWhere('dealer.createdAt <= :endDate', {
                endDate: formattedEndDate,
              });
            }
            queryBuilder.orderBy(`dealer.${sortBy}`, sortOrder);
            queryBuilder.skip((page - 1) * limit).take(limit);
            const [dealers, total] = await queryBuilder.getManyAndCount();
            const data = dealers.map((dealer) => ({
              ...dealer,
              requestStatus: requestStatusMap.get(dealer.dealerCode) || null,
            }));
            return {
              isError: false,
              message:
                'List of dealers fetched successfully for this manufacturer',
              data,
              meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
              },
            };
          } catch (error) {
            common_1.Logger.error(error.message, error.stack);
            throw error;
          }
        }
        async getOrderConfig(manufacturerCode) {
          try {
            const orderConfig = await this.orderConfigRepository.findOne({
              where: { manufacturerCode: manufacturerCode },
            });
            if (!orderConfig) {
              throw new common_1.NotFoundException(
                'Order configuration not found',
              );
            }
            const { ...response } = orderConfig;
            return response;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async upsertOrderConfig(body, createdBy) {
          const { mnfCode, ...fields } = body;
          const manufacturer = await this.manufacturerRepository.findOne({
            where: { manufacturerCode: mnfCode },
          });
          if (!manufacturer) {
            throw new common_1.NotFoundException('Manufacturer not found');
          }
          let orderConfig = await this.orderConfigRepository.findOne({
            where: { manufacturerCode: mnfCode },
          });
          if (!orderConfig) {
            orderConfig = this.orderConfigRepository.create({
              manufacturerCode: mnfCode,
              ...fields,
              createdBy,
            });
          } else {
            Object.assign(orderConfig, fields);
            orderConfig.updatedBy = createdBy;
          }
          const saved = await this.orderConfigRepository.save(orderConfig);
          const { ...response } = saved;
          return response;
        }
        async getDealerListForSelection(manufacturerCode) {
          try {
            const manufacturer = await this.manufacturerRepository.findOne({
              where: { manufacturerCode },
            });
            if (!manufacturer) {
              throw new common_1.NotFoundException('Manufacturer not found');
            }
            const allDealers = await this.dealerRepository.find({
              select: ['dealerCode', 'dealerName'],
            });
            const dealerRequests = await this.dealerRequestRepository.find({
              where: { manufacturerCode },
            });
            const requestStatusMap = new Map();
            dealerRequests.forEach((req) => {
              requestStatusMap.set(req.dealerCode, req.status);
            });
            const accessibleDealers = [];
            const unaccessedDealers = [];
            for (const dealer of allDealers) {
              const requestStatus = requestStatusMap.get(dealer.dealerCode);
              const dealerItem = {
                dealerCode: dealer.dealerCode,
                dealerName: dealer.dealerName,
              };
              if (requestStatus === enum_1.DealerStatusEnum.APPROVED) {
                accessibleDealers.push({
                  ...dealerItem,
                  isApproved: true,
                  isPending: false,
                  isRejected: false,
                  isBlacklisted: false,
                  isNotRequested: false,
                });
              } else if (requestStatus === enum_1.DealerStatusEnum.PENDING) {
                accessibleDealers.push({
                  ...dealerItem,
                  isApproved: false,
                  isPending: true,
                  isRejected: false,
                  isBlacklisted: false,
                  isNotRequested: false,
                });
              } else if (
                requestStatus === enum_1.DealerStatusEnum.BLACKLISTED
              ) {
                unaccessedDealers.push({
                  ...dealerItem,
                  isApproved: false,
                  isPending: false,
                  isRejected: false,
                  isBlacklisted: true,
                  isNotRequested: false,
                });
              } else if (requestStatus === enum_1.DealerStatusEnum.REJECTED) {
                unaccessedDealers.push({
                  ...dealerItem,
                  isApproved: false,
                  isPending: false,
                  isRejected: true,
                  isBlacklisted: false,
                  isNotRequested: false,
                });
              } else {
                unaccessedDealers.push({
                  ...dealerItem,
                  isApproved: false,
                  isPending: false,
                  isRejected: false,
                  isBlacklisted: false,
                  isNotRequested: true,
                });
              }
            }
            return {
              accessibleDealers,
              unaccessedDealers,
            };
          } catch (error) {
            common_1.Logger.error(
              error.message,
              error.stack,
              'getDealerListForSelection',
            );
            throw error;
          }
        }
        async manageDealer(manufacturerCode, dto) {
          try {
            const manufacturer = await this.manufacturerRepository.findOne({
              where: { manufacturerCode },
            });
            if (!manufacturer) {
              throw new common_1.NotFoundException('Manufacturer not found');
            }
            const newDealerCodes = dto.dealerCodes || [];
            if (newDealerCodes.length > 0) {
              const existingDealer = await this.dealerRepository.find({
                where: { dealerCode: (0, typeorm_1.In)(newDealerCodes) },
                select: ['dealerCode'],
              });
              const existingCodes = existingDealer.map((m) => m.dealerCode);
              const invalidCodes = newDealerCodes.filter(
                (code) => !existingCodes.includes(code),
              );
              if (invalidCodes.length > 0) {
                throw new common_1.NotFoundException(
                  `Dealer not found: ${invalidCodes.join(', ')}`,
                );
              }
            }
            const existingRequests = await this.dealerRequestRepository.find({
              where: { manufacturerCode },
            });
            const existingRequestMap = new Map();
            existingRequests.forEach((req) => {
              existingRequestMap.set(req.dealerCode, req);
            });
            const toAdd = newDealerCodes.filter(
              (code) => !existingRequestMap.has(code),
            );
            const toUpdate = newDealerCodes.filter(
              (code) =>
                existingRequestMap.get(code)?.status ===
                enum_1.DealerStatusEnum.REJECTED,
            );
            const toRemove = existingRequests
              .filter((req) => !newDealerCodes.includes(req.dealerCode))
              .map((req) => req.dealerCode);
            if (toAdd.length > 0) {
              const newRequests = toAdd.map((dealerCode) => {
                return this.dealerRequestRepository.create({
                  dealerCode,
                  manufacturerCode,
                  status: enum_1.DealerStatusEnum.PENDING,
                  requestDate: new Date(),
                });
              });
              await this.dealerRequestRepository.save(newRequests);
            }
            if (toUpdate.length > 0) {
              for (const dealerCode of toUpdate) {
                const existingRequest = existingRequestMap.get(dealerCode);
                if (existingRequest) {
                  existingRequest.status = enum_1.DealerStatusEnum.PENDING;
                  existingRequest.requestDate = new Date();
                  await this.dealerRequestRepository.save(existingRequest);
                }
              }
            }
            if (toRemove.length > 0) {
              const requestsToRemove = existingRequests.filter((req) => {
                return toRemove.includes(req.dealerCode);
              });
              const approvedCodes = requestsToRemove
                .filter(
                  (req) => req.status === enum_1.DealerStatusEnum.APPROVED,
                )
                .map((req) => req.dealerCode);
              if (approvedCodes.length > 0) {
                throw new common_1.ConflictException(
                  `Cannot unassign approved dealer associations: ${approvedCodes.join(', ')}`,
                );
              }
              const pendingToRemove = requestsToRemove
                .filter((req) => req.status === enum_1.DealerStatusEnum.PENDING)
                .map((req) => req.dealerCode);
              if (pendingToRemove.length > 0) {
                await this.dealerRequestRepository.delete({
                  dealerCode: (0, typeorm_1.In)(pendingToRemove),
                  manufacturerCode,
                });
              }
            }
            const approvedRequests = await this.dealerRequestRepository.find({
              where: {
                dealerCode: (0, typeorm_1.In)(newDealerCodes),
                manufacturerCode,
                status: enum_1.DealerStatusEnum.APPROVED,
              },
            });
            const approvedDealerCodes = approvedRequests.map(
              (req) => req.dealerCode,
            );
            if (manufacturer.dealerCodes) {
              manufacturer.dealerCodes = manufacturer.dealerCodes.filter(
                (code) => approvedDealerCodes.includes(code),
              );
            }
            for (const dealerCode of approvedDealerCodes) {
              const dealer = await this.dealerRepository.findOne({
                where: { dealerCode },
              });
              if (dealer) {
                if (!dealer.manufacturerCodes?.includes(manufacturerCode)) {
                  dealer.manufacturerCodes = dealer.manufacturerCodes
                    ? [...dealer.manufacturerCodes, manufacturerCode]
                    : [manufacturerCode];
                  await this.dealerRepository.save(dealer);
                }
              }
            }
            manufacturer.dealerCodes = approvedDealerCodes;
            await this.manufacturerRepository.save(manufacturer);
            return;
          } catch (error) {
            common_1.Logger.error(error.message, error.stack, 'manageDealer');
            throw error;
          }
        }
      };
      exports.ManufacturerService = ManufacturerService;
      exports.ManufacturerService = ManufacturerService = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof repository_1.ManufacturerRepository !== 'undefined' &&
              repository_1.ManufacturerRepository) === 'function'
              ? _a
              : Object,
            typeof (_b =
              typeof repository_1.SubscriptionRepository !== 'undefined' &&
              repository_1.SubscriptionRepository) === 'function'
              ? _b
              : Object,
            typeof (_c =
              typeof repository_1.DealerRepository !== 'undefined' &&
              repository_1.DealerRepository) === 'function'
              ? _c
              : Object,
            typeof (_d =
              typeof repository_1.OrderConfigRepository !== 'undefined' &&
              repository_1.OrderConfigRepository) === 'function'
              ? _d
              : Object,
            typeof (_e =
              typeof email_1.EmailService !== 'undefined' &&
              email_1.EmailService) === 'function'
              ? _e
              : Object,
            typeof (_f =
              typeof config_1.ConfigService !== 'undefined' &&
              config_1.ConfigService) === 'function'
              ? _f
              : Object,
            typeof (_g =
              typeof repository_1.DealerRequestRepository !== 'undefined' &&
              repository_1.DealerRequestRepository) === 'function'
              ? _g
              : Object,
          ]),
        ],
        ManufacturerService,
      );

      /***/
    },
    /* 128 */
    /***/ (module) => {
      module.exports = require('exceljs');

      /***/
    },
    /* 129 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(130), exports);
      __exportStar(__webpack_require__(132), exports);

      /***/
    },
    /* 130 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __setModuleDefault =
        (this && this.__setModuleDefault) ||
        (Object.create
          ? function (o, v) {
              Object.defineProperty(o, 'default', {
                enumerable: true,
                value: v,
              });
            }
          : function (o, v) {
              o['default'] = v;
            });
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __importStar =
        (this && this.__importStar) ||
        (function () {
          var ownKeys = function (o) {
            ownKeys =
              Object.getOwnPropertyNames ||
              function (o) {
                var ar = [];
                for (var k in o)
                  if (Object.prototype.hasOwnProperty.call(o, k))
                    ar[ar.length] = k;
                return ar;
              };
            return ownKeys(o);
          };
          return function (mod) {
            if (mod && mod.__esModule) return mod;
            var result = {};
            if (mod != null)
              for (var k = ownKeys(mod), i = 0; i < k.length; i++)
                if (k[i] !== 'default') __createBinding(result, mod, k[i]);
            __setModuleDefault(result, mod);
            return result;
          };
        })();
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.EmailService = void 0;
      const common_1 = __webpack_require__(3);
      const config_1 = __webpack_require__(5);
      const nodemailer = __importStar(__webpack_require__(131));
      const logger_1 = __webpack_require__(104);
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
            logger_1.Logger.log(
              `Email sent to ${options.to} from ${fromEmail} with subject ${options.subject}`,
              'EmailService.sendMail',
            );
          } catch (error) {
            logger_1.Logger.error(
              error?.message,
              error,
              'EmailService.sendMail',
            );
            throw error;
          }
        }
      };
      exports.EmailService = EmailService;
      exports.EmailService = EmailService = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof config_1.ConfigService !== 'undefined' &&
              config_1.ConfigService) === 'function'
              ? _a
              : Object,
          ]),
        ],
        EmailService,
      );

      /***/
    },
    /* 131 */
    /***/ (module) => {
      module.exports = require('nodemailer');

      /***/
    },
    /* 132 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.EmailModule = void 0;
      const common_1 = __webpack_require__(3);
      const email_service_1 = __webpack_require__(130);
      let EmailModule = class EmailModule {};
      exports.EmailModule = EmailModule;
      exports.EmailModule = EmailModule = __decorate(
        [
          (0, common_1.Global)(),
          (0, common_1.Module)({
            providers: [email_service_1.EmailService],
            exports: [email_service_1.EmailService],
          }),
        ],
        EmailModule,
      );

      /***/
    },
    /* 133 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __setModuleDefault =
        (this && this.__setModuleDefault) ||
        (Object.create
          ? function (o, v) {
              Object.defineProperty(o, 'default', {
                enumerable: true,
                value: v,
              });
            }
          : function (o, v) {
              o['default'] = v;
            });
      var __importStar =
        (this && this.__importStar) ||
        (function () {
          var ownKeys = function (o) {
            ownKeys =
              Object.getOwnPropertyNames ||
              function (o) {
                var ar = [];
                for (var k in o)
                  if (Object.prototype.hasOwnProperty.call(o, k))
                    ar[ar.length] = k;
                return ar;
              };
            return ownKeys(o);
          };
          return function (mod) {
            if (mod && mod.__esModule) return mod;
            var result = {};
            if (mod != null)
              for (var k = ownKeys(mod), i = 0; i < k.length; i++)
                if (k[i] !== 'default') __createBinding(result, mod, k[i]);
            __setModuleDefault(result, mod);
            return result;
          };
        })();
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.renderTemplate = void 0;
      const ejs = __importStar(__webpack_require__(134));
      const path = __importStar(__webpack_require__(135));
      const TEMPLATES_DIR = path.join(__dirname, 'mail', 'templates');
      const renderTemplate = (templateName, data) => {
        const filePath = path.join(TEMPLATES_DIR, `${templateName}.ejs`);
        return ejs.renderFile(filePath, data);
      };
      exports.renderTemplate = renderTemplate;

      /***/
    },
    /* 134 */
    /***/ (module) => {
      module.exports = require('ejs');

      /***/
    },
    /* 135 */
    /***/ (module) => {
      module.exports = require('path');

      /***/
    },
    /* 136 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(137), exports);
      __exportStar(__webpack_require__(139), exports);
      __exportStar(__webpack_require__(140), exports);
      __exportStar(__webpack_require__(141), exports);
      __exportStar(__webpack_require__(142), exports);
      __exportStar(__webpack_require__(143), exports);
      __exportStar(__webpack_require__(144), exports);
      __exportStar(__webpack_require__(146), exports);

      /***/
    },
    /* 137 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.CreateManufacturerReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      const class_validator_1 = __webpack_require__(138);
      class CreateManufacturerReqDto {
        constructor() {
          this.isActive = true;
        }
      }
      exports.CreateManufacturerReqDto = CreateManufacturerReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ description: 'Manufacturer name' }),
          (0, class_transformer_1.Transform)(({ value }) =>
            value ? value?.toLowerCase() : value,
          ),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'manufacturerName',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'GST Number (unique)',
          }),
          (0, class_transformer_1.Transform)(({ value }) =>
            value ? value?.toUpperCase().trim() : value,
          ),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', Object),
        ],
        CreateManufacturerReqDto.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Manufacturer address',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ description: 'Mobile number (unique)' }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'Mobile number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Contact person name',
          }),
          (0, class_transformer_1.Transform)(({ value }) =>
            value ? value?.toLowerCase() : value,
          ),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'contactPerson',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'whatsappNumber',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 2',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'whatsappNumber2',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 3',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'whatsappNumber3',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 4',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'whatsappNumber4',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 5',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'whatsappNumber5',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 6',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'whatsappNumber6',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 7',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'whatsappNumber7',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 8',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'whatsappNumber8',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 9',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'whatsappNumber9',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 10',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'whatsappNumber10',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ description: 'Email address (unique)' }),
          (0, class_transformer_1.Transform)(({ value }) =>
            value ? value?.toLowerCase() : value,
          ),
          (0, class_validator_1.IsEmail)(),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Password (min 6 characters)',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.MinLength)(6),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata('design:type', String),
        ],
        CreateManufacturerReqDto.prototype,
        'password',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Is Active status',
            default: true,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsBoolean)(),
          __metadata('design:type', Boolean),
        ],
        CreateManufacturerReqDto.prototype,
        'isActive',
        void 0,
      );

      /***/
    },
    /* 138 */
    /***/ (module) => {
      module.exports = require('class-validator');

      /***/
    },
    /* 139 */
    /***/ (__unused_webpack_module, exports, __webpack_require__) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.UpdateManufacturerReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const create_manufacturer_req_dto_1 = __webpack_require__(137);
      class UpdateManufacturerReqDto extends (0, swagger_1.PartialType)(
        create_manufacturer_req_dto_1.CreateManufacturerReqDto,
      ) {}
      exports.UpdateManufacturerReqDto = UpdateManufacturerReqDto;

      /***/
    },
    /* 140 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ListManufacturerReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const enum_1 = __webpack_require__(7);
      const class_transformer_1 = __webpack_require__(115);
      const class_validator_1 = __webpack_require__(138);
      class ListManufacturerReqDto {
        constructor() {
          this.page = 1;
          this.limit = 10;
          this.sortBy = 'createdAt';
          this.sortOrder = enum_1.SortOrder.DESC;
        }
      }
      exports.ListManufacturerReqDto = ListManufacturerReqDto;
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Search Manufacturer by any field',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListManufacturerReqDto.prototype,
        'search',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Created By User Name',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListManufacturerReqDto.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Start Date (YYYY-MM-DD)',
          }),
          (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
            message: 'startDate must be in YYYY-MM-DD format',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListManufacturerReqDto.prototype,
        'startDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'End Date (YYYY-MM-DD)',
          }),
          (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
            message: 'endDate must be in YYYY-MM-DD format',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListManufacturerReqDto.prototype,
        'endDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Filter by active status',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsBoolean)(),
          (0, class_transformer_1.Transform)(
            ({ value }) => value === 'true' || value === true,
          ),
          __metadata('design:type', Boolean),
        ],
        ListManufacturerReqDto.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Page number (default: 1)',
            default: 1,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_transformer_1.Type)(() => Number),
          (0, class_validator_1.IsInt)(),
          (0, class_validator_1.Min)(1),
          __metadata('design:type', Number),
        ],
        ListManufacturerReqDto.prototype,
        'page',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Items per page (default: 10)',
            default: 10,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_transformer_1.Type)(() => Number),
          (0, class_validator_1.IsInt)(),
          (0, class_validator_1.Min)(1),
          __metadata('design:type', Number),
        ],
        ListManufacturerReqDto.prototype,
        'limit',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Sort by field',
            default: 'createdAt',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListManufacturerReqDto.prototype,
        'sortBy',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Sort order',
            enum: enum_1.SortOrder,
            default: enum_1.SortOrder.DESC,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsEnum)(enum_1.SortOrder),
          __metadata(
            'design:type',
            typeof (_a =
              typeof enum_1.SortOrder !== 'undefined' && enum_1.SortOrder) ===
              'function'
              ? _a
              : Object,
          ),
        ],
        ListManufacturerReqDto.prototype,
        'sortOrder',
        void 0,
      );

      /***/
    },
    /* 141 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ToggleStatusReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      class ToggleStatusReqDto {}
      exports.ToggleStatusReqDto = ToggleStatusReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ description: 'Active status to set' }),
          (0, class_validator_1.IsNotEmpty)(),
          (0, class_validator_1.IsBoolean)(),
          __metadata('design:type', Boolean),
        ],
        ToggleStatusReqDto.prototype,
        'isActive',
        void 0,
      );

      /***/
    },
    /* 142 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.BulkDeleteReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      class BulkDeleteReqDto {}
      exports.BulkDeleteReqDto = BulkDeleteReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Array of manufacturer codes to delete',
            type: [String],
          }),
          (0, class_validator_1.IsArray)(),
          (0, class_validator_1.ArrayMinSize)(1),
          (0, class_validator_1.IsString)({ each: true }),
          __metadata('design:type', Array),
        ],
        BulkDeleteReqDto.prototype,
        'codes',
        void 0,
      );

      /***/
    },
    /* 143 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ListDealerReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const enum_1 = __webpack_require__(7);
      const class_transformer_1 = __webpack_require__(115);
      const class_validator_1 = __webpack_require__(138);
      class ListDealerReqDto {
        constructor() {
          this.page = 1;
          this.limit = 10;
          this.sortBy = 'createdAt';
          this.sortOrder = enum_1.SortOrder.DESC;
        }
      }
      exports.ListDealerReqDto = ListDealerReqDto;
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Search by dealer code and name',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListDealerReqDto.prototype,
        'search',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Created By User Name',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListDealerReqDto.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Start Date (YYYY-MM-DD)',
          }),
          (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
            message: 'startDate must be in YYYY-MM-DD format',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListDealerReqDto.prototype,
        'startDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'End Date (YYYY-MM-DD)',
          }),
          (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
            message: 'endDate must be in YYYY-MM-DD format',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListDealerReqDto.prototype,
        'endDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Page number (default: 1)',
            default: 1,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_transformer_1.Type)(() => Number),
          (0, class_validator_1.IsInt)(),
          (0, class_validator_1.Min)(1),
          __metadata('design:type', Number),
        ],
        ListDealerReqDto.prototype,
        'page',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Items per page (default: 10)',
            default: 10,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_transformer_1.Type)(() => Number),
          (0, class_validator_1.IsInt)(),
          (0, class_validator_1.Min)(1),
          __metadata('design:type', Number),
        ],
        ListDealerReqDto.prototype,
        'limit',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Sort by field',
            default: 'createdAt',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListDealerReqDto.prototype,
        'sortBy',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Sort order',
            enum: enum_1.SortOrder,
            default: enum_1.SortOrder.DESC,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsEnum)(enum_1.SortOrder),
          __metadata(
            'design:type',
            typeof (_a =
              typeof enum_1.SortOrder !== 'undefined' && enum_1.SortOrder) ===
              'function'
              ? _a
              : Object,
          ),
        ],
        ListDealerReqDto.prototype,
        'sortOrder',
        void 0,
      );

      /***/
    },
    /* 144 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a,
        _b,
        _c,
        _d,
        _e,
        _f,
        _g,
        _h,
        _j,
        _k,
        _l,
        _m,
        _o,
        _p,
        _q,
        _r,
        _s,
        _t,
        _u,
        _v;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.UpsertOrderConfigReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      const class_transformer_1 = __webpack_require__(115);
      const order_config_field_dto_1 = __webpack_require__(145);
      class UpsertOrderConfigReqDto {}
      exports.UpsertOrderConfigReqDto = UpsertOrderConfigReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        UpsertOrderConfigReqDto.prototype,
        'mnfCode',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_a =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _a
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'company',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_b =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _b
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'orderRefNo',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_c =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _c
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'partyGroup',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_d =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _d
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'party',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_e =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _e
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_f =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _f
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'itemName',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_g =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _g
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'lotNo',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_h =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _h
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'grade',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_j =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _j
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'subGrade',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_k =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _k
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'pieceBox',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_l =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _l
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'quantity',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_m =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _m
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'copsCheese',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_o =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _o
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'rate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_p =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _p
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'remark',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_q =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _q
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'design',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_r =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _r
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'colour',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_s =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _s
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'shade',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_t =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _t
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'ends',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_u =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _u
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'width',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_validator_1.ValidateNested)(),
          (0, class_transformer_1.Type)(
            () => order_config_field_dto_1.OrderConfigFieldDto,
          ),
          __metadata(
            'design:type',
            typeof (_v =
              typeof order_config_field_dto_1.OrderConfigFieldDto !==
                'undefined' && order_config_field_dto_1.OrderConfigFieldDto) ===
              'function'
              ? _v
              : Object,
          ),
        ],
        UpsertOrderConfigReqDto.prototype,
        'length',
        void 0,
      );

      /***/
    },
    /* 145 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.OrderConfigFieldDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      class OrderConfigFieldDto {
        constructor() {
          this.isActive = true;
        }
      }
      exports.OrderConfigFieldDto = OrderConfigFieldDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata('design:type', String),
        ],
        OrderConfigFieldDto.prototype,
        'label',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ default: true }),
          (0, class_validator_1.IsBoolean)(),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata('design:type', Boolean),
        ],
        OrderConfigFieldDto.prototype,
        'isActive',
        void 0,
      );

      /***/
    },
    /* 146 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ManageDealerReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      class ManageDealerReqDto {}
      exports.ManageDealerReqDto = ManageDealerReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Array of dealer codes to assign to manufacturer',
            type: [String],
            example: ['D00001', 'D00002'],
          }),
          (0, class_validator_1.IsArray)(),
          (0, class_validator_1.IsString)({ each: true }),
          __metadata('design:type', Array),
        ],
        ManageDealerReqDto.prototype,
        'dealerCodes',
        void 0,
      );

      /***/
    },
    /* 147 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(148), exports);
      __exportStar(__webpack_require__(149), exports);
      __exportStar(__webpack_require__(150), exports);
      __exportStar(__webpack_require__(151), exports);
      __exportStar(__webpack_require__(152), exports);
      __exportStar(__webpack_require__(153), exports);
      __exportStar(__webpack_require__(154), exports);

      /***/
    },
    /* 148 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.CreateManufacturerResDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      class CreateManufacturerResDto {}
      exports.CreateManufacturerResDto = CreateManufacturerResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'DE0001' }),
          __metadata('design:type', String),
        ],
        CreateManufacturerResDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'deep' }),
          __metadata('design:type', String),
        ],
        CreateManufacturerResDto.prototype,
        'manufacturerName',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '6541236987598741236' }),
          __metadata('design:type', Object),
        ],
        CreateManufacturerResDto.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '123' }),
          __metadata('design:type', String),
        ],
        CreateManufacturerResDto.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '6578453245' }),
          __metadata('design:type', String),
        ],
        CreateManufacturerResDto.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: 'jay' }),
          __metadata('design:type', String),
        ],
        CreateManufacturerResDto.prototype,
        'contactPerson',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954123' }),
          __metadata('design:type', Object),
        ],
        CreateManufacturerResDto.prototype,
        'whatsappNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954124' }),
          __metadata('design:type', Object),
        ],
        CreateManufacturerResDto.prototype,
        'whatsappNumber2',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954125' }),
          __metadata('design:type', Object),
        ],
        CreateManufacturerResDto.prototype,
        'whatsappNumber3',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954126' }),
          __metadata('design:type', Object),
        ],
        CreateManufacturerResDto.prototype,
        'whatsappNumber4',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954127' }),
          __metadata('design:type', Object),
        ],
        CreateManufacturerResDto.prototype,
        'whatsappNumber5',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954128' }),
          __metadata('design:type', Object),
        ],
        CreateManufacturerResDto.prototype,
        'whatsappNumber6',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954129' }),
          __metadata('design:type', Object),
        ],
        CreateManufacturerResDto.prototype,
        'whatsappNumber7',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954120' }),
          __metadata('design:type', Object),
        ],
        CreateManufacturerResDto.prototype,
        'whatsappNumber8',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954121' }),
          __metadata('design:type', Object),
        ],
        CreateManufacturerResDto.prototype,
        'whatsappNumber9',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954123' }),
          __metadata('design:type', Object),
        ],
        CreateManufacturerResDto.prototype,
        'whatsappNumber10',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'deep@gmail.com' }),
          __metadata('design:type', String),
        ],
        CreateManufacturerResDto.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: false }),
          __metadata('design:type', Boolean),
        ],
        CreateManufacturerResDto.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'ADMIN NAME' }),
          __metadata('design:type', String),
        ],
        CreateManufacturerResDto.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: null }),
          __metadata('design:type', Object),
        ],
        CreateManufacturerResDto.prototype,
        'updatedBy',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-01-02T04:34:12.009Z' }),
          __metadata(
            'design:type',
            typeof (_a = typeof Date !== 'undefined' && Date) === 'function'
              ? _a
              : Object,
          ),
        ],
        CreateManufacturerResDto.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-01-02T04:34:12.009Z' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        CreateManufacturerResDto.prototype,
        'updatedAt',
        void 0,
      );

      /***/
    },
    /* 149 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.GetManufacturerResDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      class GetManufacturerResDto {}
      exports.GetManufacturerResDto = GetManufacturerResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'DE0001' }),
          __metadata('design:type', String),
        ],
        GetManufacturerResDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'deep' }),
          __metadata('design:type', String),
        ],
        GetManufacturerResDto.prototype,
        'manufacturerName',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '6541236987598741236' }),
          __metadata('design:type', Object),
        ],
        GetManufacturerResDto.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '123' }),
          __metadata('design:type', String),
        ],
        GetManufacturerResDto.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '6578453245' }),
          __metadata('design:type', String),
        ],
        GetManufacturerResDto.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: 'jay' }),
          __metadata('design:type', String),
        ],
        GetManufacturerResDto.prototype,
        'contactPerson',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954123' }),
          __metadata('design:type', Object),
        ],
        GetManufacturerResDto.prototype,
        'whatsappNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954124' }),
          __metadata('design:type', Object),
        ],
        GetManufacturerResDto.prototype,
        'whatsappNumber2',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954125' }),
          __metadata('design:type', Object),
        ],
        GetManufacturerResDto.prototype,
        'whatsappNumber3',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954126' }),
          __metadata('design:type', Object),
        ],
        GetManufacturerResDto.prototype,
        'whatsappNumber4',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954127' }),
          __metadata('design:type', Object),
        ],
        GetManufacturerResDto.prototype,
        'whatsappNumber5',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954128' }),
          __metadata('design:type', Object),
        ],
        GetManufacturerResDto.prototype,
        'whatsappNumber6',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954129' }),
          __metadata('design:type', Object),
        ],
        GetManufacturerResDto.prototype,
        'whatsappNumber7',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954130' }),
          __metadata('design:type', Object),
        ],
        GetManufacturerResDto.prototype,
        'whatsappNumber8',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954131' }),
          __metadata('design:type', Object),
        ],
        GetManufacturerResDto.prototype,
        'whatsappNumber9',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954132' }),
          __metadata('design:type', Object),
        ],
        GetManufacturerResDto.prototype,
        'whatsappNumber10',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'deep@gmail.com' }),
          __metadata('design:type', String),
        ],
        GetManufacturerResDto.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '123456' }),
          __metadata('design:type', String),
        ],
        GetManufacturerResDto.prototype,
        'password',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: false }),
          __metadata('design:type', Boolean),
        ],
        GetManufacturerResDto.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: [], type: [String] }),
          __metadata('design:type', Array),
        ],
        GetManufacturerResDto.prototype,
        'subscriptionsCodes',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: [], type: [String] }),
          __metadata('design:type', Array),
        ],
        GetManufacturerResDto.prototype,
        'dealerCodes',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'ADMIN NAME' }),
          __metadata('design:type', String),
        ],
        GetManufacturerResDto.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: null }),
          __metadata('design:type', Object),
        ],
        GetManufacturerResDto.prototype,
        'updatedBy',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-01-02T04:34:12.009Z' }),
          __metadata(
            'design:type',
            typeof (_a = typeof Date !== 'undefined' && Date) === 'function'
              ? _a
              : Object,
          ),
        ],
        GetManufacturerResDto.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-01-02T04:34:12.009Z' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        GetManufacturerResDto.prototype,
        'updatedAt',
        void 0,
      );

      /***/
    },
    /* 150 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.UpdateStatusResDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      class UpdateStatusResDto {}
      exports.UpdateStatusResDto = UpdateStatusResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'DE0001' }),
          __metadata('design:type', String),
        ],
        UpdateStatusResDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: false }),
          __metadata('design:type', Boolean),
        ],
        UpdateStatusResDto.prototype,
        'isActive',
        void 0,
      );

      /***/
    },
    /* 151 */
    /***/ (__unused_webpack_module, exports, __webpack_require__) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.UpdateManufacturerResDto = void 0;
      const create_manufacturer_res_dto_1 = __webpack_require__(148);
      class UpdateManufacturerResDto
        extends create_manufacturer_res_dto_1.CreateManufacturerResDto {}
      exports.UpdateManufacturerResDto = UpdateManufacturerResDto;

      /***/
    },
    /* 152 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.GetManufacturerDetailsResDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      class GetManufacturerDetailsResDto {}
      exports.GetManufacturerDetailsResDto = GetManufacturerDetailsResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'KIA INTERNATIONAL' }),
          __metadata('design:type', String),
        ],
        GetManufacturerDetailsResDto.prototype,
        'manufacturerName',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'KI0003' }),
          __metadata('design:type', String),
        ],
        GetManufacturerDetailsResDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: 'BANGALORE' }),
          __metadata('design:type', String),
        ],
        GetManufacturerDetailsResDto.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '7089602501' }),
          __metadata('design:type', String),
        ],
        GetManufacturerDetailsResDto.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '7089602501' }),
          __metadata('design:type', String),
        ],
        GetManufacturerDetailsResDto.prototype,
        'whatsappNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'rahulpatel@gmail.com' }),
          __metadata('design:type', String),
        ],
        GetManufacturerDetailsResDto.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 1 }),
          __metadata('design:type', Number),
        ],
        GetManufacturerDetailsResDto.prototype,
        'activeSubscriptions',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 1 }),
          __metadata('design:type', Number),
        ],
        GetManufacturerDetailsResDto.prototype,
        'inactiveSubscriptions',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 1 }),
          __metadata('design:type', Number),
        ],
        GetManufacturerDetailsResDto.prototype,
        'activeDealers',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 1 }),
          __metadata('design:type', Number),
        ],
        GetManufacturerDetailsResDto.prototype,
        'inactiveDealers',
        void 0,
      );

      /***/
    },
    /* 153 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a,
        _b,
        _c,
        _d,
        _e,
        _f,
        _g,
        _h,
        _j,
        _k,
        _l,
        _m,
        _o,
        _p,
        _q,
        _r,
        _s,
        _t,
        _u,
        _v;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.GetOrderConfigResDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      const order_config_interface_1 = __webpack_require__(34);
      const order_config_field_dto_1 = __webpack_require__(145);
      class GetOrderConfigResDto {}
      exports.GetOrderConfigResDto = GetOrderConfigResDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', String),
        ],
        GetOrderConfigResDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_a =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _a
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'company',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_b =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _b
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'orderRefNo',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_c =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _c
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'partyGroup',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_d =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _d
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'party',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_e =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _e
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_f =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _f
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'itemName',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_g =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _g
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'lotNo',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_h =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _h
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'grade',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_j =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _j
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'subGrade',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_k =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _k
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'pieceBox',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_l =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _l
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'quantity',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_m =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _m
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'copsCheese',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_o =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _o
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'rate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_p =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _p
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'remark',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_q =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _q
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'design',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_r =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _r
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'colour',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_s =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _s
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'shade',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_t =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _t
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'ends',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_u =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _u
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'width',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: order_config_field_dto_1.OrderConfigFieldDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_v =
              typeof order_config_interface_1.OrderConfigField !==
                'undefined' && order_config_interface_1.OrderConfigField) ===
              'function'
              ? _v
              : Object,
          ),
        ],
        GetOrderConfigResDto.prototype,
        'length',
        void 0,
      );

      /***/
    },
    /* 154 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ManageDealerResDto = exports.DealerItemDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      class DealerItemDto {}
      exports.DealerItemDto = DealerItemDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'D00001' }),
          __metadata('design:type', String),
        ],
        DealerItemDto.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'Dealer Name' }),
          __metadata('design:type', String),
        ],
        DealerItemDto.prototype,
        'dealerName',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: true,
            description: 'Flag indicating if the request is approved',
          }),
          __metadata('design:type', Boolean),
        ],
        DealerItemDto.prototype,
        'isApproved',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: false,
            description: 'Flag indicating if the request is pending',
          }),
          __metadata('design:type', Boolean),
        ],
        DealerItemDto.prototype,
        'isPending',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: false,
            description: 'Flag indicating if the request is rejected',
          }),
          __metadata('design:type', Boolean),
        ],
        DealerItemDto.prototype,
        'isRejected',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: false,
            description:
              'Flag indicating if dealer is blacklisted by manufacturer',
          }),
          __metadata('design:type', Boolean),
        ],
        DealerItemDto.prototype,
        'isBlacklisted',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: false,
            description: 'Flag indicating if the request is not requested',
          }),
          __metadata('design:type', Boolean),
        ],
        DealerItemDto.prototype,
        'isNotRequested',
        void 0,
      );
      class ManageDealerResDto {}
      exports.ManageDealerResDto = ManageDealerResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, class_transformer_1.Type)(() => DealerItemDto),
          (0, swagger_1.ApiProperty)({
            type: [DealerItemDto],
            description: 'Manufacturers with approved or pending requests',
          }),
          __metadata('design:type', Array),
        ],
        ManageDealerResDto.prototype,
        'accessibleDealers',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, class_transformer_1.Type)(() => DealerItemDto),
          (0, swagger_1.ApiProperty)({
            type: [DealerItemDto],
            description:
              'Manufacturers with rejected, blacklisted, or no request status',
          }),
          __metadata('design:type', Array),
        ],
        ManageDealerResDto.prototype,
        'unaccessedDealers',
        void 0,
      );

      /***/
    },
    /* 155 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(156), exports);
      __exportStar(__webpack_require__(157), exports);
      __exportStar(__webpack_require__(158), exports);

      /***/
    },
    /* 156 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.EmptyResDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      class EmptyResDto {}
      exports.EmptyResDto = EmptyResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: false,
          }),
          __metadata('design:type', Boolean),
        ],
        EmptyResDto.prototype,
        'isError',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: '',
            default: '',
          }),
          __metadata('design:type', String),
        ],
        EmptyResDto.prototype,
        'message',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: {},
          }),
          __metadata('design:type', Object),
        ],
        EmptyResDto.prototype,
        'data',
        void 0,
      );

      /***/
    },
    /* 157 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ResponseDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      class ResponseDto {}
      exports.ResponseDto = ResponseDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: false,
          }),
          __metadata('design:type', Boolean),
        ],
        ResponseDto.prototype,
        'isError',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: 'Success',
          }),
          __metadata('design:type', String),
        ],
        ResponseDto.prototype,
        'message',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: {},
          }),
          __metadata('design:type', Object),
        ],
        ResponseDto.prototype,
        'data',
        void 0,
      );

      /***/
    },
    /* 158 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.PaginationResDto = exports.MetaDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const response_dto_1 = __webpack_require__(157);
      const class_transformer_1 = __webpack_require__(115);
      class MetaDto {}
      exports.MetaDto = MetaDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ type: 'number', example: 100 }),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Number),
        ],
        MetaDto.prototype,
        'total',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ type: 'number', example: 1 }),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Number),
        ],
        MetaDto.prototype,
        'page',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ type: 'number', example: 10 }),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Number),
        ],
        MetaDto.prototype,
        'limit',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ type: 'number', example: 10 }),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Number),
        ],
        MetaDto.prototype,
        'totalPages',
        void 0,
      );
      class PaginationResDto extends response_dto_1.ResponseDto {}
      exports.PaginationResDto = PaginationResDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            type: MetaDto,
          }),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', MetaDto),
        ],
        PaginationResDto.prototype,
        'meta',
        void 0,
      );

      /***/
    },
    /* 159 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DealerModule = void 0;
      const common_1 = __webpack_require__(3);
      const dealer_controller_1 = __webpack_require__(160);
      const dealer_service_1 = __webpack_require__(161);
      const email_1 = __webpack_require__(129);
      let DealerModule = class DealerModule {};
      exports.DealerModule = DealerModule;
      exports.DealerModule = DealerModule = __decorate(
        [
          (0, common_1.Module)({
            imports: [email_1.EmailModule],
            controllers: [dealer_controller_1.DealerController],
            providers: [dealer_service_1.DealerService],
          }),
        ],
        DealerModule,
      );

      /***/
    },
    /* 160 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var __param =
        (this && this.__param) ||
        function (paramIndex, decorator) {
          return function (target, key) {
            decorator(target, key, paramIndex);
          };
        };
      var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DealerController = void 0;
      const common_1 = __webpack_require__(3);
      const dealer_service_1 = __webpack_require__(161);
      const swagger_1 = __webpack_require__(112);
      const express_1 = __webpack_require__(126);
      const interface_1 = __webpack_require__(30);
      const res_1 = __webpack_require__(162);
      const req_1 = __webpack_require__(170);
      const response_interceptor_1 = __webpack_require__(116);
      const auth_1 = __webpack_require__(118);
      const dto_1 = __webpack_require__(155);
      let DealerController = class DealerController {
        constructor(dealerService) {
          this.dealerService = dealerService;
        }
        async create(dto, req) {
          return await this.dealerService.addDealer(dto, req?.user?.name);
        }
        async findAll(query) {
          return await this.dealerService.findAll(query);
        }
        async findOne(code) {
          return await this.dealerService.findOne(code);
        }
        async exportToExcel(res) {
          res.set({
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Expose-Headers': 'content-disposition',
            'Access-Control-Allow-Headers':
              'Origin, X-Requested-With, Content-Type, Accept, Authorization',
          });
          return await this.dealerService.exportToExcel(res);
        }
        async toggleStatus(code, dto) {
          return await this.dealerService.toggleStatus(code, dto);
        }
        async update(code, dto) {
          return await this.dealerService.update(code, dto);
        }
        async bulkRemove(dto) {
          return await this.dealerService.bulkRemove(dto);
        }
        async remove(code) {
          return await this.dealerService.remove(code);
        }
        async getDealerDetails(dealerCode) {
          return await this.dealerService.getDealerDetails(dealerCode);
        }
        async getManufacturerList(dealerCode) {
          return await this.dealerService.getManufacturerListForSelection(
            dealerCode,
          );
        }
        async manageManufacturers(dealerCode, manageDto) {
          return await this.dealerService.updateManufacturerAssociations(
            dealerCode,
            manageDto,
          );
        }
        async listManufacturersForDealer(dealerCode, query) {
          return await this.dealerService.listDealerManufacturers(
            dealerCode,
            query,
          );
        }
        async listBillingParties(dealerCode) {
          return await this.dealerService.listBillingParties(dealerCode);
        }
      };
      exports.DealerController = DealerController;
      __decorate(
        [
          (0, common_1.Post)('add'),
          (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
          (0, swagger_1.ApiOperation)({ summary: 'Add dealer' }),
          (0, swagger_1.ApiOkResponse)({
            type: res_1.CreateDealerResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 201,
            description: 'Dealer created successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 409,
            description: 'Dealer with email/GST already exists',
          }),
          (0, response_interceptor_1.Response)(
            res_1.CreateDealerResDto,
            'Dealer created successfully',
          ),
          __param(0, (0, common_1.Body)()),
          __param(1, (0, common_1.Req)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_b =
              typeof req_1.CreateDealerReqDto !== 'undefined' &&
              req_1.CreateDealerReqDto) === 'function'
              ? _b
              : Object,
            typeof (_c =
              typeof interface_1.AuthRequest !== 'undefined' &&
              interface_1.AuthRequest) === 'function'
              ? _c
              : Object,
          ]),
          __metadata(
            'design:returntype',
            typeof (_d = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _d
              : Object,
          ),
        ],
        DealerController.prototype,
        'create',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)(),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'List Dealer with search, filter and pagination',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: [res_1.GetDealerResDto],
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'List of dealers',
          }),
          __param(0, (0, common_1.Query)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_e =
              typeof req_1.ListDealerReqDto !== 'undefined' &&
              req_1.ListDealerReqDto) === 'function'
              ? _e
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        DealerController.prototype,
        'findAll',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)(':code'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Get Dealer by code',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: res_1.GetDealerResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Dealer fetched successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Dealer not found',
          }),
          (0, response_interceptor_1.Response)(
            res_1.GetDealerResDto,
            'Dealer fetched successfully',
          ),
          __param(0, (0, common_1.Param)('code')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata(
            'design:returntype',
            typeof (_f = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _f
              : Object,
          ),
        ],
        DealerController.prototype,
        'findOne',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)('excel/export'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Export dealer list Excel sheet',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Excel file downloaded',
          }),
          __param(0, (0, common_1.Res)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_g =
              typeof express_1.Response !== 'undefined' &&
              express_1.Response) === 'function'
              ? _g
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        DealerController.prototype,
        'exportToExcel',
        null,
      );
      __decorate(
        [
          (0, common_1.Patch)('/update-status/:code'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({ summary: 'Active/InActive dealer' }),
          (0, swagger_1.ApiParam)({ name: 'code', description: 'Dealer code' }),
          (0, swagger_1.ApiOkResponse)({
            type: res_1.UpdateDealerStatusResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Status updated successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Dealer not found',
          }),
          (0, response_interceptor_1.Response)(
            res_1.UpdateDealerStatusResDto,
            'Dealer status updated successfully',
          ),
          __param(0, (0, common_1.Param)('code')),
          __param(1, (0, common_1.Body)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            String,
            typeof (_h =
              typeof req_1.ToggleStatusReqDto !== 'undefined' &&
              req_1.ToggleStatusReqDto) === 'function'
              ? _h
              : Object,
          ]),
          __metadata(
            'design:returntype',
            typeof (_j = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _j
              : Object,
          ),
        ],
        DealerController.prototype,
        'toggleStatus',
        null,
      );
      __decorate(
        [
          (0, common_1.Patch)(':code'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({ summary: 'Edit dealer' }),
          (0, swagger_1.ApiParam)({ name: 'code', description: 'Dealer code' }),
          (0, swagger_1.ApiOkResponse)({
            type: res_1.UpdateDealerResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Dealer updated successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Dealer not found',
          }),
          (0, swagger_1.ApiResponse)({
            status: 409,
            description: 'Dealer with email/GST already exists',
          }),
          (0, response_interceptor_1.Response)(
            res_1.UpdateDealerResDto,
            'Dealer updated successfully',
          ),
          __param(0, (0, common_1.Param)('code')),
          __param(1, (0, common_1.Body)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            String,
            typeof (_k =
              typeof req_1.UpdateDealerReqDto !== 'undefined' &&
              req_1.UpdateDealerReqDto) === 'function'
              ? _k
              : Object,
          ]),
          __metadata(
            'design:returntype',
            typeof (_l = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _l
              : Object,
          ),
        ],
        DealerController.prototype,
        'update',
        null,
      );
      __decorate(
        [
          (0, common_1.Delete)('delete-bulk'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Delete multiple dealers by codes',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: dto_1.EmptyResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Dealers deleted successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'No dealers found with provided codes',
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'Selected dealer deleted successfully',
          ),
          __param(0, (0, common_1.Body)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_m =
              typeof req_1.BulkDeleteReqDto !== 'undefined' &&
              req_1.BulkDeleteReqDto) === 'function'
              ? _m
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        DealerController.prototype,
        'bulkRemove',
        null,
      );
      __decorate(
        [
          (0, common_1.Delete)(':code'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({ summary: 'Delete single dealer' }),
          (0, swagger_1.ApiParam)({ name: 'code', description: 'Dealer code' }),
          (0, swagger_1.ApiOkResponse)({
            type: dto_1.EmptyResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Dealer deleted successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Dealer not found',
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'Dealer deleted successfully',
          ),
          __param(0, (0, common_1.Param)('code')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata('design:returntype', Promise),
        ],
        DealerController.prototype,
        'remove',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)(':dealerCode/details'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Dealer details with manufacturer and billing party count',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: res_1.GetDealerDetailsResDto,
          }),
          (0, swagger_1.ApiParam)({
            name: 'dealerCode',
            description: 'Dealer code',
            type: String,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Dealer details retrieved successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Dealer not found',
          }),
          (0, response_interceptor_1.Response)(
            res_1.GetDealerDetailsResDto,
            'Dealer details retrieved successfully',
          ),
          __param(0, (0, common_1.Param)('dealerCode')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata(
            'design:returntype',
            typeof (_o = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _o
              : Object,
          ),
        ],
        DealerController.prototype,
        'getDealerDetails',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)(':dealerCode/manufacturers/list'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Manufacturer list for manage manufacturer',
          }),
          (0, swagger_1.ApiParam)({
            name: 'dealerCode',
            description: 'Dealer code',
            type: String,
          }),
          (0, swagger_1.ApiOkResponse)({
            type: res_1.ManageManufacturerResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description:
              'List of accessible and unaccessed manufacturers for a dealer',
            type: res_1.ManageManufacturerResDto,
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Dealer not found',
          }),
          (0, response_interceptor_1.Response)(
            res_1.ManageManufacturerResDto,
            'Manufacturer list fetched successfully',
          ),
          __param(0, (0, common_1.Param)('dealerCode')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata(
            'design:returntype',
            typeof (_p = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _p
              : Object,
          ),
        ],
        DealerController.prototype,
        'getManufacturerList',
        null,
      );
      __decorate(
        [
          (0, common_1.Patch)(':dealerCode/manage-manufacturers'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Manage manufacturer for particular dealer',
          }),
          (0, swagger_1.ApiParam)({
            name: 'dealerCode',
            description: 'Dealer code',
            type: String,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Manufacturers assigned to dealer successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Dealer or manufacturer not found',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: dto_1.EmptyResDto,
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'Manufacturers assigned to dealer successfully',
          ),
          __param(0, (0, common_1.Param)('dealerCode')),
          __param(1, (0, common_1.Body)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            String,
            typeof (_q =
              typeof req_1.ManageManufacturerReqDto !== 'undefined' &&
              req_1.ManageManufacturerReqDto) === 'function'
              ? _q
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        DealerController.prototype,
        'manageManufacturers',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)(':dealerCode/manufacturers'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'List manufacturers assigned to a dealer',
          }),
          (0, swagger_1.ApiParam)({
            name: 'dealerCode',
            description: 'Dealer code',
            type: String,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'List of manufacturers assigned to this dealer',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Dealer not found',
          }),
          __param(0, (0, common_1.Param)('dealerCode')),
          __param(1, (0, common_1.Query)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            String,
            typeof (_r =
              typeof req_1.ListManufacturerReqDto !== 'undefined' &&
              req_1.ListManufacturerReqDto) === 'function'
              ? _r
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        DealerController.prototype,
        'listManufacturersForDealer',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)(':dealerCode/billing-parties'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'List billing parties with approval status for dealer',
          }),
          (0, swagger_1.ApiParam)({
            name: 'dealerCode',
            description: 'Dealer code',
            type: String,
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Billing parties fetched successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Dealer not found',
          }),
          (0, response_interceptor_1.Response)(
            res_1.GetBillingPartyResDto,
            'Billing parties fetched successfully',
          ),
          __param(0, (0, common_1.Param)('dealerCode')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata('design:returntype', Promise),
        ],
        DealerController.prototype,
        'listBillingParties',
        null,
      );
      exports.DealerController = DealerController = __decorate(
        [
          (0, swagger_1.ApiTags)('Dealer Management'),
          (0, swagger_1.ApiBearerAuth)(),
          (0, common_1.UseGuards)(auth_1.JwtGuard),
          (0, common_1.Controller)('dealer'),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof dealer_service_1.DealerService !== 'undefined' &&
              dealer_service_1.DealerService) === 'function'
              ? _a
              : Object,
          ]),
        ],
        DealerController,
      );

      /***/
    },
    /* 161 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f, _g;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DealerService = void 0;
      const common_1 = __webpack_require__(3);
      const config_1 = __webpack_require__(5);
      const repository_1 = __webpack_require__(70);
      const email_1 = __webpack_require__(129);
      const admin_email_template_utility_1 = __webpack_require__(133);
      const typeorm_1 = __webpack_require__(28);
      const exceljs_1 = __webpack_require__(128);
      const enum_1 = __webpack_require__(7);
      let DealerService = class DealerService {
        constructor(
          dealerRepository,
          manufacturerRepository,
          billingPartyRepository,
          subscriptionRepository,
          emailService,
          configService,
          dealerRequestRepository,
        ) {
          this.dealerRepository = dealerRepository;
          this.manufacturerRepository = manufacturerRepository;
          this.billingPartyRepository = billingPartyRepository;
          this.subscriptionRepository = subscriptionRepository;
          this.emailService = emailService;
          this.configService = configService;
          this.dealerRequestRepository = dealerRequestRepository;
        }
        async addDealer(dto, createdBy) {
          try {
            await this.checkUniqueness(dto);
            this.validateWhatsappNumbers(dto);
            dto.gstNumber = dto.gstNumber?.trim() === '' ? null : dto.gstNumber;
            let manufacturer = null;
            if (
              dto.manufacturerCode &&
              dto.manufacturerCode?.length > 0 &&
              dto.manufacturerCode !== 'undefined' &&
              dto.manufacturerCode !== 'null'
            ) {
              manufacturer = await this.manufacturerRepository.findOne({
                where: { manufacturerCode: dto.manufacturerCode },
              });
              if (!manufacturer) {
                throw new common_1.NotFoundException(
                  `Manufacturer with code ${dto.manufacturerCode} not found`,
                );
              }
            }
            const dealerCode = await this.generateDealerCode(dto?.dealerName);
            const dealer = this.dealerRepository.create({
              dealerCode,
              ...dto,
              createdBy: createdBy,
            });
            const savedDealer = await this.dealerRepository.save(dealer);
            if (manufacturer) {
              const dealerRequest = this.dealerRequestRepository.create({
                dealer: { dealerCode: savedDealer.dealerCode },
                manufacturer: { manufacturerCode: dto.manufacturerCode },
                status: enum_1.DealerStatusEnum.PENDING,
                requestDate: new Date(),
              });
              await this.dealerRequestRepository.save(dealerRequest);
            }
            const loginUrl = this.configService.get(
              'passwordReset.dealerFrontendUrl',
            );
            const html = await (0,
            admin_email_template_utility_1.renderTemplate)(
              'dealer-credentials',
              {
                dealerName: savedDealer.dealerName,
                email: savedDealer.email,
                password: dto.password,
                loginUrl,
              },
            );
            await this.emailService.sendMail({
              to: savedDealer.email,
              subject: 'Your DMS Account Credentials',
              html,
            });
            return savedDealer;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async findAll(query) {
          try {
            const {
              search,
              isActive,
              page = 1,
              limit = 10,
              sortBy = 'createdAt',
              sortOrder = 'DESC',
              createdBy,
              startDate,
              endDate,
            } = query;
            if (startDate && !this.isValidDate(startDate)) {
              throw new common_1.UnprocessableEntityException(
                'startDate must be a valid date in YYYY-MM-DD format',
              );
            }
            if (endDate && !this.isValidDate(endDate)) {
              throw new common_1.UnprocessableEntityException(
                'endDate must be a valid date in YYYY-MM-DD format',
              );
            }
            const queryBuilder =
              this.dealerRepository.createQueryBuilder('dealer');
            queryBuilder.select([
              'dealer.dealerCode',
              'dealer.dealerName',
              'dealer.gstNumber',
              'dealer.address',
              'dealer.mobileNumber',
              'dealer.contactPerson',
              'dealer.whatsappNumber',
              'dealer.email',
              'dealer.isActive',
              'dealer.createdBy',
              'dealer.createdAt',
            ]);
            if (
              search &&
              search?.length > 0 &&
              search !== 'undefined' &&
              search !== 'null'
            ) {
              queryBuilder.andWhere(
                '(LOWER(dealer.dealerName) LIKE LOWER(:search) OR LOWER(dealer.dealerCode) LIKE LOWER(:search) OR LOWER(dealer.gstNumber) LIKE LOWER(:search) OR LOWER(dealer.address) LIKE LOWER(:search) OR LOWER(dealer.mobileNumber) LIKE LOWER(:search) OR LOWER(dealer.contactPerson) LIKE LOWER(:search) OR LOWER(dealer.whatsappNumber) LIKE LOWER(:search) OR LOWER(dealer.email) LIKE LOWER(:search))',
                { search: `%${search}%` },
              );
            }
            if (
              createdBy &&
              createdBy?.length > 0 &&
              createdBy !== 'undefined' &&
              createdBy !== 'null'
            ) {
              const whereMethod = search ? 'andWhere' : 'where';
              queryBuilder[whereMethod]('dealer.createdBy = :createdBy', {
                createdBy,
              });
            }
            if (isActive !== undefined && isActive !== null) {
              const whereMethod = search || createdBy ? 'andWhere' : 'where';
              queryBuilder[whereMethod]('dealer.isActive = :isActive', {
                isActive,
              });
            }
            if (startDate || endDate) {
              const formattedStartDate = `${startDate} 00:00:00`;
              const formattedEndDate = `${endDate} 23:59:59`;
              const whereMethod = search || createdBy ? 'andWhere' : 'where';
              if (startDate && endDate) {
                queryBuilder[whereMethod](
                  'dealer.createdAt BETWEEN :startDate AND :endDate',
                  { startDate: formattedStartDate, endDate: formattedEndDate },
                );
              } else if (startDate) {
                queryBuilder[whereMethod]('dealer.createdAt >= :startDate', {
                  startDate: formattedStartDate,
                });
              } else if (endDate) {
                queryBuilder[whereMethod]('dealer.createdAt <= :endDate', {
                  endDate: formattedEndDate,
                });
              }
            }
            queryBuilder.orderBy(`dealer.${sortBy}`, sortOrder);
            queryBuilder.skip((page - 1) * limit).take(limit);
            const [data, total] = await queryBuilder.getManyAndCount();
            return {
              isError: false,
              message: 'List of dealers fetched successfully',
              data,
              meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
              },
            };
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async findOne(code) {
          try {
            const dealer = await this.dealerRepository.findOne({
              where: { dealerCode: code },
            });
            if (!dealer) {
              throw new common_1.NotFoundException('Dealer not found');
            }
            return dealer;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async exportToExcel(res) {
          try {
            const dealers = await this.dealerRepository.find({
              order: { createdAt: 'DESC' },
            });
            const workbook = new exceljs_1.Workbook();
            const worksheet = workbook.addWorksheet('Dealers');
            worksheet.columns = [
              { header: 'SR. NO.', key: 'srNo', width: 10 },
              { header: 'CODE', key: 'code', width: 20 },
              { header: 'DEALER NAME', key: 'name', width: 30 },
              { header: 'GST NO.', key: 'gst', width: 20 },
              { header: 'ADDRESS', key: 'address', width: 30 },
              { header: 'MOBILE NO.', key: 'mobile', width: 15 },
              { header: 'CONTACT PERSON', key: 'contactPerson', width: 20 },
              { header: 'WHATSAPP NO.', key: 'whatsapp', width: 15 },
              { header: 'LOGIN EMAIL', key: 'email', width: 25 },
              { header: 'STATUS', key: 'status', width: 15 },
              { header: 'CREATED AT', key: 'createdAt', width: 20 },
              { header: 'CREATED BY', key: 'createdBy', width: 20 },
            ];
            dealers.forEach((dealer, index) => {
              worksheet.addRow({
                srNo: index + 1,
                code: dealer?.dealerCode,
                name: dealer?.dealerName,
                gst: dealer?.gstNumber,
                address: dealer?.address || '-',
                mobile: dealer?.mobileNumber,
                contactPerson: dealer?.contactPerson || '-',
                whatsapp: dealer?.whatsappNumber || '-',
                email: dealer?.email,
                status: dealer?.isActive ? 'ACTIVE' : 'INACTIVE',
                createdAt: dealer?.createdAt
                  ? new Date(dealer?.createdAt).toISOString().split('T')[0]
                  : '-',
                createdBy: dealer?.createdBy || '-',
              });
            });
            res.setHeader(
              'Content-Type',
              'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            );
            res.setHeader(
              'Content-Disposition',
              'attachment; filename=' + 'dealers.xlsx',
            );
            await workbook.xlsx.write(res);
            res.end();
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async toggleStatus(code, dto) {
          try {
            const dealer = await this.dealerRepository.findOne({
              where: { dealerCode: code },
            });
            if (!dealer) {
              throw new common_1.NotFoundException('Dealer not found');
            }
            dealer.isActive = dto.isActive;
            const updatedDealer = await this.dealerRepository.save(dealer);
            return {
              dealerCode: updatedDealer.dealerCode,
              isActive: updatedDealer.isActive,
            };
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async update(code, dto) {
          try {
            const dealer = await this.dealerRepository.findOne({
              where: { dealerCode: code },
            });
            if (!dealer) {
              throw new common_1.NotFoundException('Dealer not found');
            }
            this.validateWhatsappNumbers(dto);
            await this.checkUniqueness(dto, code);
            if (dto.email && dto.email !== dealer.email) {
              dealer.isEmailVerified = false;
            }
            const updatedDealer = this.dealerRepository.merge(dealer, dto);
            return await this.dealerRepository.save(updatedDealer);
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async remove(code) {
          try {
            const dealer = await this.dealerRepository.findOne({
              where: { dealerCode: code },
            });
            if (!dealer) {
              throw new common_1.NotFoundException('Dealer not found');
            }
            if (dealer.isActive) {
              throw new common_1.UnprocessableEntityException(
                'Active dealer cannot be deleted',
              );
            }
            const isAssignedInDealer =
              dealer?.manufacturerCodes && dealer.manufacturerCodes.length > 0;
            const isAssignedToManufacturer = await this.manufacturerRepository
              .createQueryBuilder('mnf')
              .where(`CONCAT(',', mnf.dealerCodes, ',') LIKE :dealerCode`, {
                dealerCode: `%,${code},%`,
              })
              .getExists();
            const isAssignedToSubscription = await this.subscriptionRepository
              .createQueryBuilder('subs')
              .where(`CONCAT(',', subs.dealerCodes, ',') LIKE :dealerCode`, {
                dealerCode: `%,${code},%`,
              })
              .getExists();
            if (
              isAssignedToManufacturer ||
              isAssignedToSubscription ||
              isAssignedInDealer
            ) {
              throw new common_1.UnprocessableEntityException(
                'Inactive dealer linked to manufacturer or subscription cannot be deleted',
              );
            }
            await this.dealerRepository.remove(dealer);
            return;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async bulkRemove(dto) {
          try {
            const dealers = await this.dealerRepository.find({
              where: { dealerCode: (0, typeorm_1.In)(dto.codes) },
            });
            if (dealers.length === 0) {
              throw new common_1.NotFoundException(
                'No dealers found with the provided codes',
              );
            }
            const cannotDeleteCodes = [];
            const canDeleteDealers = [];
            const inactiveDealers = dealers.filter((d) => {
              if (d.isActive) {
                cannotDeleteCodes.push(d.dealerCode);
                return false;
              }
              return true;
            });
            const inactiveDealerCodes = inactiveDealers.map(
              (d) => d.dealerCode,
            );
            const assignedInMnf = new Set();
            const assignedInSubs = new Set();
            if (inactiveDealerCodes.length > 0) {
              const mnfQb =
                this.manufacturerRepository.createQueryBuilder('mnf');
              const subQb =
                this.subscriptionRepository.createQueryBuilder('subs');
              const mnfConditions = inactiveDealerCodes
                .map(
                  (code) =>
                    `(CONCAT(',', mnf.dealerCodes, ',') LIKE '%,${code},%')`,
                )
                .join(' OR ');
              mnfQb.where(mnfConditions);
              const subConditions = inactiveDealerCodes
                .map(
                  (code) =>
                    `(CONCAT(',', subs.dealerCodes, ',') LIKE '%,${code},%')`,
                )
                .join(' OR ');
              subQb.where(subConditions);
              const [manufacturers, subscriptions] = await Promise.all([
                mnfQb.getMany(),
                subQb.getMany(),
              ]);
              manufacturers.forEach((m) => {
                m.dealerCodes?.forEach((c) => assignedInMnf.add(c));
              });
              subscriptions.forEach((s) => {
                s.dealerCodes?.forEach((c) => assignedInSubs.add(c));
              });
            }
            for (const dealer of inactiveDealers) {
              const isAssignedInDealer =
                dealer.manufacturerCodes && dealer.manufacturerCodes.length > 0;
              if (
                isAssignedInDealer ||
                assignedInMnf.has(dealer.dealerCode) ||
                assignedInSubs.has(dealer.dealerCode)
              ) {
                cannotDeleteCodes.push(dealer.dealerCode);
              } else {
                canDeleteDealers.push(dealer);
              }
            }
            if (cannotDeleteCodes.length > 0) {
              throw new common_1.UnprocessableEntityException(
                `Deletion not allowed. Dealers ${cannotDeleteCodes.join(', ')} are active or linked to manufacturer/subscription.`,
              );
            }
            await this.dealerRepository.remove(canDeleteDealers);
            return;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async getDealerDetails(code) {
          try {
            const dealer = await this.dealerRepository.findOne({
              where: { dealerCode: code },
            });
            if (!dealer) {
              throw new common_1.NotFoundException('Dealer not found');
            }
            let activeManufacturers = 0;
            let inactiveManufacturers = 0;
            if (dealer?.manufacturerCodes?.length) {
              [activeManufacturers, inactiveManufacturers] = await Promise.all([
                this.manufacturerRepository.count({
                  where: {
                    manufacturerCode: (0, typeorm_1.In)(
                      dealer?.manufacturerCodes,
                    ),
                    isActive: true,
                  },
                }),
                this.manufacturerRepository.count({
                  where: {
                    manufacturerCode: (0, typeorm_1.In)(
                      dealer?.manufacturerCodes,
                    ),
                    isActive: false,
                  },
                }),
              ]);
            }
            const activeBillingParties = 1;
            const inactiveBillingParties = 1;
            return {
              dealerName: dealer?.dealerName,
              dealerCode: dealer?.dealerCode,
              address: dealer?.address,
              mobileNumber: dealer?.mobileNumber,
              whatsappNumber: dealer?.whatsappNumber,
              email: dealer?.email,
              activeManufacturers,
              inactiveManufacturers,
              activeBillingParties,
              inactiveBillingParties,
            };
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async getManufacturerListForSelection(dealerCode) {
          try {
            const dealer = await this.dealerRepository.findOne({
              where: { dealerCode },
            });
            if (!dealer) {
              throw new common_1.NotFoundException('Dealer not found');
            }
            const allManufacturers = await this.manufacturerRepository.find({
              select: ['manufacturerCode', 'manufacturerName'],
            });
            const dealerRequests = await this.dealerRequestRepository.find({
              where: { dealerCode },
            });
            const requestStatusMap = new Map();
            dealerRequests.forEach((req) => {
              requestStatusMap.set(req.manufacturerCode, req.status);
            });
            const accessibleManufacturers = [];
            const unaccessedManufacturers = [];
            for (const manufacturer of allManufacturers) {
              const requestStatus = requestStatusMap.get(
                manufacturer.manufacturerCode,
              );
              const manufacturerItem = {
                manufacturerCode: manufacturer.manufacturerCode,
                manufacturerName: manufacturer.manufacturerName,
              };
              if (requestStatus === enum_1.DealerStatusEnum.APPROVED) {
                accessibleManufacturers.push({
                  ...manufacturerItem,
                  isApproved: true,
                  isPending: false,
                  isRejected: false,
                  isBlacklisted: false,
                  isNotRequested: false,
                });
              }
              if (requestStatus === enum_1.DealerStatusEnum.PENDING) {
                accessibleManufacturers.push({
                  ...manufacturerItem,
                  isApproved: false,
                  isPending: true,
                  isRejected: false,
                  isBlacklisted: false,
                  isNotRequested: false,
                });
              } else if (
                requestStatus === enum_1.DealerStatusEnum.BLACKLISTED
              ) {
                unaccessedManufacturers.push({
                  ...manufacturerItem,
                  isApproved: false,
                  isPending: false,
                  isRejected: false,
                  isBlacklisted: true,
                  isNotRequested: false,
                });
              } else if (requestStatus === enum_1.DealerStatusEnum.REJECTED) {
                unaccessedManufacturers.push({
                  ...manufacturerItem,
                  isApproved: false,
                  isPending: false,
                  isRejected: true,
                  isBlacklisted: false,
                  isNotRequested: false,
                });
              } else {
                unaccessedManufacturers.push({
                  ...manufacturerItem,
                  isApproved: false,
                  isPending: false,
                  isRejected: false,
                  isBlacklisted: false,
                  isNotRequested: true,
                });
              }
            }
            return {
              accessibleManufacturers,
              unaccessedManufacturers,
            };
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async updateManufacturerAssociations(dealerCode, dto) {
          try {
            const dealer = await this.dealerRepository.findOne({
              where: { dealerCode },
            });
            if (!dealer) {
              throw new common_1.NotFoundException('Dealer not found');
            }
            const newManufacturerCodes = dto.manufacturerCodes || [];
            if (newManufacturerCodes.length > 0) {
              const existingManufacturers =
                await this.manufacturerRepository.find({
                  where: {
                    manufacturerCode: (0, typeorm_1.In)(newManufacturerCodes),
                  },
                  select: ['manufacturerCode'],
                });
              const existingCodes = existingManufacturers.map(
                (m) => m.manufacturerCode,
              );
              const invalidCodes = newManufacturerCodes.filter(
                (code) => !existingCodes.includes(code),
              );
              if (invalidCodes.length > 0) {
                throw new common_1.NotFoundException(
                  `Manufacturers not found: ${invalidCodes.join(', ')}`,
                );
              }
            }
            const existingRequests = await this.dealerRequestRepository.find({
              where: { dealerCode },
            });
            const existingRequestMap = new Map();
            existingRequests.forEach((req) => {
              existingRequestMap.set(req.manufacturerCode, req);
            });
            const toAdd = newManufacturerCodes.filter(
              (code) => !existingRequestMap.has(code),
            );
            const toUpdate = newManufacturerCodes.filter(
              (code) =>
                existingRequestMap.get(code)?.status ===
                enum_1.DealerStatusEnum.REJECTED,
            );
            const toRemove = existingRequests
              .filter(
                (req) => !newManufacturerCodes.includes(req.manufacturerCode),
              )
              .map((req) => req.manufacturerCode);
            if (toAdd.length > 0) {
              const newRequests = toAdd.map((manufacturerCode) => {
                return this.dealerRequestRepository.create({
                  dealerCode,
                  manufacturerCode,
                  status: enum_1.DealerStatusEnum.PENDING,
                  requestDate: new Date(),
                });
              });
              await this.dealerRequestRepository.save(newRequests);
            }
            if (toUpdate.length > 0) {
              for (const manufacturerCode of toUpdate) {
                const existingRequest =
                  existingRequestMap.get(manufacturerCode);
                if (existingRequest) {
                  existingRequest.status = enum_1.DealerStatusEnum.PENDING;
                  existingRequest.requestDate = new Date();
                  await this.dealerRequestRepository.save(existingRequest);
                }
              }
            }
            if (toRemove.length > 0) {
              const requestsToRemove = existingRequests.filter((req) =>
                toRemove.includes(req.manufacturerCode),
              );
              const approvedCodes = requestsToRemove
                .filter(
                  (req) => req.status === enum_1.DealerStatusEnum.APPROVED,
                )
                .map((req) => req.manufacturerCode);
              if (approvedCodes.length > 0) {
                throw new common_1.ConflictException(
                  `Cannot unassign approved manufacturer associations: ${approvedCodes.join(', ')}`,
                );
              }
              const pendingToRemove = requestsToRemove
                .filter((req) => req.status === enum_1.DealerStatusEnum.PENDING)
                .map((req) => req.manufacturerCode);
              if (pendingToRemove.length > 0) {
                await this.dealerRequestRepository.delete({
                  dealerCode,
                  manufacturerCode: (0, typeorm_1.In)(pendingToRemove),
                });
              }
            }
            const approvedRequests = await this.dealerRequestRepository.find({
              where: {
                dealerCode,
                manufacturerCode: (0, typeorm_1.In)(newManufacturerCodes),
                status: enum_1.DealerStatusEnum.APPROVED,
              },
            });
            const approvedManufacturerCodes = approvedRequests.map(
              (req) => req.manufacturerCode,
            );
            if (dealer.manufacturerCodes) {
              dealer.manufacturerCodes = dealer.manufacturerCodes.filter(
                (code) => approvedManufacturerCodes.includes(code),
              );
            }
            for (const manufacturerCode of approvedManufacturerCodes) {
              const manufacturer = await this.manufacturerRepository.findOne({
                where: { manufacturerCode },
              });
              if (manufacturer) {
                if (!manufacturer.dealerCodes?.includes(dealerCode)) {
                  manufacturer.dealerCodes = manufacturer.dealerCodes
                    ? [...manufacturer.dealerCodes, dealerCode]
                    : [dealerCode];
                  await this.manufacturerRepository.save(manufacturer);
                }
              }
            }
            dealer.manufacturerCodes = approvedManufacturerCodes;
            await this.dealerRepository.save(dealer);
            return;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async listDealerManufacturers(dealerCode, dto) {
          try {
            const dealer = await this.dealerRepository.findOne({
              where: { dealerCode },
            });
            if (!dealer) {
              throw new common_1.NotFoundException('Dealer not found');
            }
            const approvedManufacturerCodes = dealer.manufacturerCodes || [];
            const pendingRequests = await this.dealerRequestRepository.find({
              where: { dealerCode, status: enum_1.DealerStatusEnum.PENDING },
              select: ['manufacturerCode'],
            });
            const pendingManufacturerCodes = pendingRequests.map(
              (req) => req.manufacturerCode,
            );
            const allManufacturerCodes = [
              ...new Set([
                ...approvedManufacturerCodes,
                ...pendingManufacturerCodes,
              ]),
            ];
            if (allManufacturerCodes.length === 0) {
              return {
                isError: false,
                message:
                  'List of manufacturers fetched successfully for this dealer',
                data: [],
                meta: {
                  total: 0,
                  page: dto.page,
                  limit: dto.limit,
                  totalPages: 0,
                },
              };
            }
            const statusMap = new Map();
            approvedManufacturerCodes.forEach((code) => {
              statusMap.set(code, enum_1.DealerStatusEnum.APPROVED);
            });
            pendingManufacturerCodes.forEach((code) => {
              statusMap.set(code, enum_1.DealerStatusEnum.PENDING);
            });
            const {
              search,
              page = 1,
              limit = 10,
              sortBy = 'createdAt',
              sortOrder = 'DESC',
            } = dto;
            const queryBuilder = this.manufacturerRepository
              .createQueryBuilder('manufacturer')
              .select([
                'manufacturer.manufacturerCode',
                'manufacturer.manufacturerName',
                'manufacturer.gstNumber',
                'manufacturer.address',
                'manufacturer.mobileNumber',
                'manufacturer.contactPerson',
                'manufacturer.whatsappNumber',
                'manufacturer.email',
                'manufacturer.isActive',
                'manufacturer.createdBy',
                'manufacturer.createdAt',
                'manufacturer.updatedAt',
              ])
              .where('manufacturer.manufacturerCode IN (:...codes)', {
                codes: allManufacturerCodes,
              });
            if (search && search.trim() !== '') {
              queryBuilder.andWhere(
                '(manufacturer.manufacturerCode LIKE :search OR manufacturer.manufacturerName LIKE :search)',
                { search: `%${search}%` },
              );
            }
            queryBuilder.orderBy(`manufacturer.${sortBy}`, sortOrder);
            queryBuilder.skip((page - 1) * limit).take(limit);
            const [manufacturers, total] = await queryBuilder.getManyAndCount();
            const data = manufacturers.map((manufacturer) => ({
              ...manufacturer,
              requestStatus:
                statusMap.get(manufacturer.manufacturerCode) || null,
            }));
            return {
              isError: false,
              message:
                'List of manufacturers fetched successfully for this dealer',
              data,
              meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
              },
            };
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async generateDealerCode(name) {
          let prefix = '';
          const words = name.trim().split(/\s+/);
          if (words.length > 1) {
            prefix = `${words[0][0].toUpperCase()}${words[1][0].toUpperCase()}`;
          } else {
            prefix = name.substring(0, 2).toUpperCase();
          }
          const lastDealer = await this.dealerRepository.findOne({
            where: { dealerCode: (0, typeorm_1.Like)(`${prefix}%`) },
            order: { dealerCode: 'DESC' },
          });
          let counter = 1;
          if (lastDealer) {
            const lastCode = lastDealer.dealerCode;
            const lastCounterStr = lastCode.replace(prefix, '');
            const lastCounter = parseInt(lastCounterStr, 10);
            if (!isNaN(lastCounter)) {
              counter = lastCounter + 1;
            }
          }
          const counterStr = counter.toString().padStart(4, '0');
          return `${prefix}${counterStr}`;
        }
        async checkUniqueness(dto, currentCode) {
          const dealerConditions = [];
          if (dto?.email) dealerConditions.push({ email: dto?.email });
          if (dto?.mobileNumber)
            dealerConditions.push({ mobileNumber: dto?.mobileNumber });
          if (dto?.whatsappNumber)
            dealerConditions.push({ whatsappNumber: dto?.whatsappNumber });
          if (dto?.gstNumber && dto?.gstNumber?.trim() !== '') {
            if (dto?.gstNumber !== 'URP') {
              dealerConditions.push({ gstNumber: dto?.gstNumber });
            }
          }
          if (dealerConditions && dealerConditions?.length > 0) {
            const existingDealer = await this.dealerRepository.findOne({
              where: dealerConditions,
            });
            if (existingDealer && existingDealer.dealerCode !== currentCode) {
              if (dto?.email && existingDealer.email === dto?.email)
                throw new common_1.ConflictException(
                  'Dealer with this email already exists',
                );
              if (dto?.gstNumber && dto?.gstNumber?.trim() !== '') {
                if (
                  dto?.gstNumber !== 'URP' &&
                  existingDealer.gstNumber === dto?.gstNumber
                )
                  throw new common_1.ConflictException(
                    'Dealer with this GST number already exists',
                  );
              }
              if (
                dto?.mobileNumber &&
                existingDealer.mobileNumber === dto?.mobileNumber
              )
                throw new common_1.ConflictException(
                  'Dealer with this mobile number already exists',
                );
              if (
                dto?.whatsappNumber &&
                existingDealer.whatsappNumber === dto?.whatsappNumber
              )
                throw new common_1.ConflictException(
                  'Dealer with this whatsapp number already exists',
                );
            }
          }
        }
        validateWhatsappNumbers(dto) {
          const numbers = [
            dto.whatsappNumber,
            dto.whatsappNumber2,
            dto.whatsappNumber3,
            dto.whatsappNumber4,
            dto.whatsappNumber5,
            dto.whatsappNumber6,
            dto.whatsappNumber7,
            dto.whatsappNumber8,
            dto.whatsappNumber9,
            dto.whatsappNumber10,
          ]
            .filter((num) => typeof num === 'string' && num.trim() !== '')
            .map((num) => num.trim());
          const seen = new Set();
          const duplicates = new Set();
          for (const num of numbers) {
            if (seen.has(num)) {
              duplicates.add(num);
            } else {
              seen.add(num);
            }
          }
          if (duplicates.size > 0) {
            throw new common_1.ConflictException(
              `Duplicate WhatsApp numbers: ${[...duplicates].join(', ')}`,
            );
          }
        }
        isValidDate(dateString) {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return false;
          const [year, month, day] = dateString.split('-').map(Number);
          const date = new Date(year, month - 1, day);
          return (
            date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day
          );
        }
        async listBillingParties(dealerCode) {
          const dealerExistsInDealerTable = await this.dealerRepository.exists({
            where: { dealerCode },
          });
          if (!dealerExistsInDealerTable) {
            throw new common_1.NotFoundException(
              'Dealer not found in Dealer Records',
            );
          }
          const billingParties = await this.billingPartyRepository
            .createQueryBuilder('bp')
            .leftJoinAndSelect('bp.approvals', 'approval')
            .leftJoinAndSelect('approval.manufacturer', 'manufacturer')
            .where('bp.dealerCode = :dealerCode', { dealerCode })
            .getMany();
          const data = billingParties.map((bp) => ({
            dealerCode: bp.dealerCode,
            partyName: bp.partyName,
            gstNumber: bp.gstNumber,
            mobileNumber: bp.mobileNumber,
            email: bp.email,
            isActive: bp.isActive,
            approvals:
              bp.approvals?.map((approval) => ({
                manufacturerName: approval.manufacturer?.manufacturerName,
                approvalStatus: approval.approvalStatus,
              })) ?? [],
          }));
          return data;
        }
      };
      exports.DealerService = DealerService;
      exports.DealerService = DealerService = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof repository_1.DealerRepository !== 'undefined' &&
              repository_1.DealerRepository) === 'function'
              ? _a
              : Object,
            typeof (_b =
              typeof repository_1.ManufacturerRepository !== 'undefined' &&
              repository_1.ManufacturerRepository) === 'function'
              ? _b
              : Object,
            typeof (_c =
              typeof repository_1.BillingPartyRepository !== 'undefined' &&
              repository_1.BillingPartyRepository) === 'function'
              ? _c
              : Object,
            typeof (_d =
              typeof repository_1.SubscriptionRepository !== 'undefined' &&
              repository_1.SubscriptionRepository) === 'function'
              ? _d
              : Object,
            typeof (_e =
              typeof email_1.EmailService !== 'undefined' &&
              email_1.EmailService) === 'function'
              ? _e
              : Object,
            typeof (_f =
              typeof config_1.ConfigService !== 'undefined' &&
              config_1.ConfigService) === 'function'
              ? _f
              : Object,
            typeof (_g =
              typeof repository_1.DealerRequestRepository !== 'undefined' &&
              repository_1.DealerRequestRepository) === 'function'
              ? _g
              : Object,
          ]),
        ],
        DealerService,
      );

      /***/
    },
    /* 162 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(163), exports);
      __exportStar(__webpack_require__(164), exports);
      __exportStar(__webpack_require__(165), exports);
      __exportStar(__webpack_require__(166), exports);
      __exportStar(__webpack_require__(167), exports);
      __exportStar(__webpack_require__(168), exports);
      __exportStar(__webpack_require__(169), exports);

      /***/
    },
    /* 163 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.CreateDealerResDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      class CreateDealerResDto {}
      exports.CreateDealerResDto = CreateDealerResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'DE0001' }),
          __metadata('design:type', String),
        ],
        CreateDealerResDto.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'deep' }),
          __metadata('design:type', String),
        ],
        CreateDealerResDto.prototype,
        'dealerName',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '6541236987598741236' }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '123' }),
          __metadata('design:type', String),
        ],
        CreateDealerResDto.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '6578453245' }),
          __metadata('design:type', String),
        ],
        CreateDealerResDto.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: 'jay' }),
          __metadata('design:type', String),
        ],
        CreateDealerResDto.prototype,
        'contactPerson',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954123' }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'whatsappNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954124' }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'whatsappNumber2',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954125' }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'whatsappNumber3',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954126' }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'whatsappNumber4',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954127' }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'whatsappNumber5',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954128' }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'whatsappNumber6',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954129' }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'whatsappNumber7',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954130' }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'whatsappNumber8',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954131' }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'whatsappNumber9',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954132' }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'whatsappNumber10',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'deep@gmail.com' }),
          __metadata('design:type', String),
        ],
        CreateDealerResDto.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: false }),
          __metadata('design:type', Boolean),
        ],
        CreateDealerResDto.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'ADMIN NAME' }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: null }),
          __metadata('design:type', Object),
        ],
        CreateDealerResDto.prototype,
        'updatedBy',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-01-02T04:34:12.009Z' }),
          __metadata(
            'design:type',
            typeof (_a = typeof Date !== 'undefined' && Date) === 'function'
              ? _a
              : Object,
          ),
        ],
        CreateDealerResDto.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-01-02T04:34:12.009Z' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        CreateDealerResDto.prototype,
        'updatedAt',
        void 0,
      );

      /***/
    },
    /* 164 */
    /***/ (__unused_webpack_module, exports, __webpack_require__) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.UpdateDealerResDto = void 0;
      const create_dealer_res_dto_1 = __webpack_require__(163);
      class UpdateDealerResDto
        extends create_dealer_res_dto_1.CreateDealerResDto {}
      exports.UpdateDealerResDto = UpdateDealerResDto;

      /***/
    },
    /* 165 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.GetDealerResDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      class GetDealerResDto {}
      exports.GetDealerResDto = GetDealerResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'DE0001' }),
          __metadata('design:type', String),
        ],
        GetDealerResDto.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'deep' }),
          __metadata('design:type', String),
        ],
        GetDealerResDto.prototype,
        'dealerName',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '6541236987598741236' }),
          __metadata('design:type', Object),
        ],
        GetDealerResDto.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '123' }),
          __metadata('design:type', String),
        ],
        GetDealerResDto.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '6578453245' }),
          __metadata('design:type', String),
        ],
        GetDealerResDto.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: 'jay' }),
          __metadata('design:type', String),
        ],
        GetDealerResDto.prototype,
        'contactPerson',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954123' }),
          __metadata('design:type', Object),
        ],
        GetDealerResDto.prototype,
        'whatsappNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954124' }),
          __metadata('design:type', Object),
        ],
        GetDealerResDto.prototype,
        'whatsappNumber2',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954125' }),
          __metadata('design:type', Object),
        ],
        GetDealerResDto.prototype,
        'whatsappNumber3',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954126' }),
          __metadata('design:type', Object),
        ],
        GetDealerResDto.prototype,
        'whatsappNumber4',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954127' }),
          __metadata('design:type', Object),
        ],
        GetDealerResDto.prototype,
        'whatsappNumber5',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954128' }),
          __metadata('design:type', Object),
        ],
        GetDealerResDto.prototype,
        'whatsappNumber6',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954129' }),
          __metadata('design:type', Object),
        ],
        GetDealerResDto.prototype,
        'whatsappNumber7',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954130' }),
          __metadata('design:type', Object),
        ],
        GetDealerResDto.prototype,
        'whatsappNumber8',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954131' }),
          __metadata('design:type', Object),
        ],
        GetDealerResDto.prototype,
        'whatsappNumber9',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '6578954132' }),
          __metadata('design:type', Object),
        ],
        GetDealerResDto.prototype,
        'whatsappNumber10',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'deep@gmail.com' }),
          __metadata('design:type', String),
        ],
        GetDealerResDto.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '123456' }),
          __metadata('design:type', String),
        ],
        GetDealerResDto.prototype,
        'password',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: false }),
          __metadata('design:type', Boolean),
        ],
        GetDealerResDto.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: [], type: [String] }),
          __metadata('design:type', Array),
        ],
        GetDealerResDto.prototype,
        'manufacturerCodes',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'ADMIN NAME' }),
          __metadata('design:type', String),
        ],
        GetDealerResDto.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: null }),
          __metadata('design:type', Object),
        ],
        GetDealerResDto.prototype,
        'updatedBy',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-01-02T04:34:12.009Z' }),
          __metadata(
            'design:type',
            typeof (_a = typeof Date !== 'undefined' && Date) === 'function'
              ? _a
              : Object,
          ),
        ],
        GetDealerResDto.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-01-02T04:34:12.009Z' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        GetDealerResDto.prototype,
        'updatedAt',
        void 0,
      );

      /***/
    },
    /* 166 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.UpdateDealerStatusResDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      class UpdateDealerStatusResDto {}
      exports.UpdateDealerStatusResDto = UpdateDealerStatusResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'DE0001' }),
          __metadata('design:type', String),
        ],
        UpdateDealerStatusResDto.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: false }),
          __metadata('design:type', Boolean),
        ],
        UpdateDealerStatusResDto.prototype,
        'isActive',
        void 0,
      );

      /***/
    },
    /* 167 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.GetDealerDetailsResDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      class GetDealerDetailsResDto {}
      exports.GetDealerDetailsResDto = GetDealerDetailsResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'DEALER NAME' }),
          __metadata('design:type', String),
        ],
        GetDealerDetailsResDto.prototype,
        'dealerName',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'DE0001' }),
          __metadata('design:type', String),
        ],
        GetDealerDetailsResDto.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '123' }),
          __metadata('design:type', String),
        ],
        GetDealerDetailsResDto.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '7089602501' }),
          __metadata('design:type', String),
        ],
        GetDealerDetailsResDto.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: '7089602501' }),
          __metadata('design:type', String),
        ],
        GetDealerDetailsResDto.prototype,
        'whatsappNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'rahulpatel@gmail.com' }),
          __metadata('design:type', String),
        ],
        GetDealerDetailsResDto.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 1 }),
          __metadata('design:type', Number),
        ],
        GetDealerDetailsResDto.prototype,
        'activeManufacturers',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 1 }),
          __metadata('design:type', Number),
        ],
        GetDealerDetailsResDto.prototype,
        'inactiveManufacturers',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 1 }),
          __metadata('design:type', Number),
        ],
        GetDealerDetailsResDto.prototype,
        'activeBillingParties',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 1 }),
          __metadata('design:type', Number),
        ],
        GetDealerDetailsResDto.prototype,
        'inactiveBillingParties',
        void 0,
      );

      /***/
    },
    /* 168 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ManageManufacturerResDto = exports.ManufacturerItemDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      class ManufacturerItemDto {}
      exports.ManufacturerItemDto = ManufacturerItemDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'MNF001' }),
          __metadata('design:type', String),
        ],
        ManufacturerItemDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'Manufacturer Name' }),
          __metadata('design:type', String),
        ],
        ManufacturerItemDto.prototype,
        'manufacturerName',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: false,
            description: 'Flag indicating if the request is approved',
          }),
          __metadata('design:type', Boolean),
        ],
        ManufacturerItemDto.prototype,
        'isApproved',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: false,
            description: 'Flag indicating if the request is pending',
          }),
          __metadata('design:type', Boolean),
        ],
        ManufacturerItemDto.prototype,
        'isPending',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: false,
            description: 'Flag indicating if the request is rejected',
          }),
          __metadata('design:type', Boolean),
        ],
        ManufacturerItemDto.prototype,
        'isRejected',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: false,
            description:
              'Flag indicating if dealer is blacklisted by manufacturer',
          }),
          __metadata('design:type', Boolean),
        ],
        ManufacturerItemDto.prototype,
        'isBlacklisted',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: false,
            description: 'Flag indicating if the request is not requested',
          }),
          __metadata('design:type', Boolean),
        ],
        ManufacturerItemDto.prototype,
        'isNotRequested',
        void 0,
      );
      class ManageManufacturerResDto {}
      exports.ManageManufacturerResDto = ManageManufacturerResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, class_transformer_1.Type)(() => ManufacturerItemDto),
          (0, swagger_1.ApiProperty)({
            type: [ManufacturerItemDto],
            description: 'Manufacturers with approved or pending requests',
          }),
          __metadata('design:type', Array),
        ],
        ManageManufacturerResDto.prototype,
        'accessibleManufacturers',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, class_transformer_1.Type)(() => ManufacturerItemDto),
          (0, swagger_1.ApiProperty)({
            type: [ManufacturerItemDto],
            description:
              'Manufacturers with rejected, blacklisted, or no request status',
          }),
          __metadata('design:type', Array),
        ],
        ManageManufacturerResDto.prototype,
        'unaccessedManufacturers',
        void 0,
      );

      /***/
    },
    /* 169 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.BillingPartyApprovalResDto = exports.GetBillingPartyResDto =
        void 0;
      const swagger_1 = __webpack_require__(112);
      const billing_party_approval_status_enum_1 = __webpack_require__(11);
      const class_transformer_1 = __webpack_require__(115);
      class GetBillingPartyResDto {}
      exports.GetBillingPartyResDto = GetBillingPartyResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'DLR001' }),
          __metadata('design:type', String),
        ],
        GetBillingPartyResDto.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'ABC Party' }),
          __metadata('design:type', String),
        ],
        GetBillingPartyResDto.prototype,
        'partyName',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'GST000' }),
          __metadata('design:type', Object),
        ],
        GetBillingPartyResDto.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '9876543210' }),
          __metadata('design:type', String),
        ],
        GetBillingPartyResDto.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'abc@example.com' }),
          __metadata('design:type', String),
        ],
        GetBillingPartyResDto.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: true }),
          __metadata('design:type', Boolean),
        ],
        GetBillingPartyResDto.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [(0, class_transformer_1.Expose)(), __metadata('design:type', Array)],
        GetBillingPartyResDto.prototype,
        'approvals',
        void 0,
      );
      class BillingPartyApprovalResDto {}
      exports.BillingPartyApprovalResDto = BillingPartyApprovalResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'Manufacturer A' }),
          __metadata('design:type', String),
        ],
        BillingPartyApprovalResDto.prototype,
        'manufacturerName',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'approved' }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof billing_party_approval_status_enum_1.BillingPartyApprovalStatus !==
                'undefined' &&
              billing_party_approval_status_enum_1.BillingPartyApprovalStatus) ===
              'function'
              ? _a
              : Object,
          ),
        ],
        BillingPartyApprovalResDto.prototype,
        'approvalStatus',
        void 0,
      );

      /***/
    },
    /* 170 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(171), exports);
      __exportStar(__webpack_require__(172), exports);
      __exportStar(__webpack_require__(173), exports);
      __exportStar(__webpack_require__(174), exports);
      __exportStar(__webpack_require__(175), exports);
      __exportStar(__webpack_require__(176), exports);
      __exportStar(__webpack_require__(177), exports);

      /***/
    },
    /* 171 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.CreateDealerReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      const class_validator_1 = __webpack_require__(138);
      class CreateDealerReqDto {
        constructor() {
          this.isActive = true;
        }
      }
      exports.CreateDealerReqDto = CreateDealerReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ description: 'Dealer name' }),
          (0, class_transformer_1.Transform)(({ value }) =>
            value ? value?.toLowerCase() : value,
          ),
          (0, class_validator_1.IsNotEmpty)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'dealerName',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description:
              'Manufacturer code (optional) provide while creating dealer for a specific manufacturer in manufacturer management details page',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Dealer GST Number (unique)',
          }),
          (0, class_transformer_1.Transform)(({ value }) =>
            value ? value?.toUpperCase().trim() : value,
          ),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', Object),
        ],
        CreateDealerReqDto.prototype,
        'gstNumber',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({ description: 'Dealer address' }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'address',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ description: 'Mobile number (unique)' }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'Mobile number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsNotEmpty)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'mobileNumber',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Contact person name',
          }),
          (0, class_transformer_1.Transform)(({ value }) =>
            value ? value?.toLowerCase() : value,
          ),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'contactPerson',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'whatsappNumber',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 2',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'whatsappNumber2',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 3',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'whatsappNumber3',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 4',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'whatsappNumber4',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 5',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'whatsappNumber5',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 6',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'whatsappNumber6',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 7',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'whatsappNumber7',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 8',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'whatsappNumber8',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 9',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'whatsappNumber9',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'WhatsApp number 10',
          }),
          (0, class_validator_1.Matches)(/^\d{10}$/, {
            message: 'WhatsApp number must be exactly 10 digits',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'whatsappNumber10',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ description: 'Email address (unique)' }),
          (0, class_transformer_1.Transform)(({ value }) =>
            value ? value?.toLowerCase() : value,
          ),
          (0, class_validator_1.IsEmail)(),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'email',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Password (min 6 characters)',
          }),
          (0, class_validator_1.MinLength)(6),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata('design:type', String),
        ],
        CreateDealerReqDto.prototype,
        'password',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Is Active status',
            default: true,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsBoolean)(),
          __metadata('design:type', Boolean),
        ],
        CreateDealerReqDto.prototype,
        'isActive',
        void 0,
      );

      /***/
    },
    /* 172 */
    /***/ (__unused_webpack_module, exports, __webpack_require__) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.UpdateDealerReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const create_delaer_req_dto_1 = __webpack_require__(171);
      class UpdateDealerReqDto extends (0, swagger_1.PartialType)(
        create_delaer_req_dto_1.CreateDealerReqDto,
      ) {}
      exports.UpdateDealerReqDto = UpdateDealerReqDto;

      /***/
    },
    /* 173 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ListDealerReqDto = exports.SortOrder = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      const class_validator_1 = __webpack_require__(138);
      var SortOrder;
      (function (SortOrder) {
        SortOrder['ASC'] = 'ASC';
        SortOrder['DESC'] = 'DESC';
      })(SortOrder || (exports.SortOrder = SortOrder = {}));
      class ListDealerReqDto {
        constructor() {
          this.page = 1;
          this.limit = 10;
          this.sortBy = 'createdAt';
          this.sortOrder = SortOrder.DESC;
        }
      }
      exports.ListDealerReqDto = ListDealerReqDto;
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Search Dealer by all fields',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListDealerReqDto.prototype,
        'search',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Created By User Name',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListDealerReqDto.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Start Date (YYYY-MM-DD)',
          }),
          (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
            message: 'startDate must be in YYYY-MM-DD format',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListDealerReqDto.prototype,
        'startDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'End Date (YYYY-MM-DD)',
          }),
          (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
            message: 'endDate must be in YYYY-MM-DD format',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListDealerReqDto.prototype,
        'endDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Filter by active status',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsBoolean)(),
          (0, class_transformer_1.Transform)(
            ({ value }) => value === 'true' || value === true,
          ),
          __metadata('design:type', Boolean),
        ],
        ListDealerReqDto.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Page number (default: 1)',
            default: 1,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_transformer_1.Type)(() => Number),
          (0, class_validator_1.IsInt)(),
          (0, class_validator_1.Min)(1),
          __metadata('design:type', Number),
        ],
        ListDealerReqDto.prototype,
        'page',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Items per page (default: 10)',
            default: 10,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_transformer_1.Type)(() => Number),
          (0, class_validator_1.IsInt)(),
          (0, class_validator_1.Min)(1),
          __metadata('design:type', Number),
        ],
        ListDealerReqDto.prototype,
        'limit',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Sort by field',
            default: 'createdAt',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListDealerReqDto.prototype,
        'sortBy',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Sort order',
            enum: SortOrder,
            default: SortOrder.DESC,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsEnum)(SortOrder),
          __metadata('design:type', String),
        ],
        ListDealerReqDto.prototype,
        'sortOrder',
        void 0,
      );

      /***/
    },
    /* 174 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ToggleStatusReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      class ToggleStatusReqDto {}
      exports.ToggleStatusReqDto = ToggleStatusReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ description: 'Active status to set' }),
          (0, class_validator_1.IsNotEmpty)(),
          (0, class_validator_1.IsBoolean)(),
          __metadata('design:type', Boolean),
        ],
        ToggleStatusReqDto.prototype,
        'isActive',
        void 0,
      );

      /***/
    },
    /* 175 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.BulkDeleteReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      class BulkDeleteReqDto {}
      exports.BulkDeleteReqDto = BulkDeleteReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Array of manufacturer codes to delete',
            type: [String],
          }),
          (0, class_validator_1.IsArray)(),
          (0, class_validator_1.ArrayMinSize)(1),
          (0, class_validator_1.IsString)({ each: true }),
          __metadata('design:type', Array),
        ],
        BulkDeleteReqDto.prototype,
        'codes',
        void 0,
      );

      /***/
    },
    /* 176 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ManageManufacturerReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      class ManageManufacturerReqDto {}
      exports.ManageManufacturerReqDto = ManageManufacturerReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Array of manufacturer codes to assign to dealer',
            type: [String],
            example: ['MNF001', 'MNF002'],
          }),
          (0, class_validator_1.IsArray)(),
          (0, class_validator_1.IsString)({ each: true }),
          __metadata('design:type', Array),
        ],
        ManageManufacturerReqDto.prototype,
        'manufacturerCodes',
        void 0,
      );

      /***/
    },
    /* 177 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ListManufacturerReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      const class_validator_1 = __webpack_require__(138);
      var SortOrder;
      (function (SortOrder) {
        SortOrder['ASC'] = 'ASC';
        SortOrder['DESC'] = 'DESC';
      })(SortOrder || (SortOrder = {}));
      class ListManufacturerReqDto {
        constructor() {
          this.page = 1;
          this.limit = 10;
          this.sortBy = 'createdAt';
          this.sortOrder = SortOrder.DESC;
        }
      }
      exports.ListManufacturerReqDto = ListManufacturerReqDto;
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Search by manufacturer code and name',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListManufacturerReqDto.prototype,
        'search',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Page number (default: 1)',
            default: 1,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_transformer_1.Type)(() => Number),
          (0, class_validator_1.IsInt)(),
          (0, class_validator_1.Min)(1),
          __metadata('design:type', Number),
        ],
        ListManufacturerReqDto.prototype,
        'page',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Items per page (default: 10)',
            default: 10,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_transformer_1.Type)(() => Number),
          (0, class_validator_1.IsInt)(),
          (0, class_validator_1.Min)(1),
          __metadata('design:type', Number),
        ],
        ListManufacturerReqDto.prototype,
        'limit',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Sort by field',
            default: 'createdAt',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListManufacturerReqDto.prototype,
        'sortBy',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Sort order',
            enum: SortOrder,
            default: SortOrder.DESC,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsEnum)(SortOrder),
          __metadata('design:type', String),
        ],
        ListManufacturerReqDto.prototype,
        'sortOrder',
        void 0,
      );

      /***/
    },
    /* 178 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SubscriptionModule = void 0;
      const common_1 = __webpack_require__(3);
      const subscription_controller_1 = __webpack_require__(179);
      const subscription_service_1 = __webpack_require__(180);
      const repository_module_1 = __webpack_require__(25);
      let SubscriptionModule = class SubscriptionModule {};
      exports.SubscriptionModule = SubscriptionModule;
      exports.SubscriptionModule = SubscriptionModule = __decorate(
        [
          (0, common_1.Module)({
            imports: [repository_module_1.RepositoryModule],
            controllers: [subscription_controller_1.SubscriptionController],
            providers: [subscription_service_1.SubscriptionService],
          }),
        ],
        SubscriptionModule,
      );

      /***/
    },
    /* 179 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var __param =
        (this && this.__param) ||
        function (paramIndex, decorator) {
          return function (target, key) {
            decorator(target, key, paramIndex);
          };
        };
      var _a,
        _b,
        _c,
        _d,
        _e,
        _f,
        _g,
        _h,
        _j,
        _k,
        _l,
        _m,
        _o,
        _p,
        _q,
        _r,
        _s,
        _t,
        _u;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SubscriptionController = void 0;
      const common_1 = __webpack_require__(3);
      const swagger_1 = __webpack_require__(112);
      const auth_1 = __webpack_require__(118);
      const subscription_service_1 = __webpack_require__(180);
      const create_subscription_dto_1 = __webpack_require__(183);
      const update_subscription_dto_1 = __webpack_require__(184);
      const list_subscription_req_dto_1 = __webpack_require__(185);
      const response_interceptor_1 = __webpack_require__(116);
      const interface_1 = __webpack_require__(30);
      const dto_1 = __webpack_require__(155);
      const create_subscription_response_dto_1 = __webpack_require__(186);
      const update_subscription_response_dto_1 = __webpack_require__(187);
      const toggle_status_response_dto_1 = __webpack_require__(188);
      const bulk_delete_subscription_req_dto_1 = __webpack_require__(189);
      const get_subscription_details_response_1 = __webpack_require__(190);
      const get_dealers_by_manufacturer_res_dto_1 = __webpack_require__(191);
      const get_dealers_by_manufacturer_req_dto_1 = __webpack_require__(192);
      const express_1 = __webpack_require__(126);
      const get_manufacturer_list_res_dto_1 = __webpack_require__(193);
      let SubscriptionController = class SubscriptionController {
        constructor(subscriptionService) {
          this.subscriptionService = subscriptionService;
        }
        async getManufacturerList() {
          return await this.subscriptionService.getManufacturerList();
        }
        async findAll(query) {
          return await this.subscriptionService.findAll(query);
        }
        async getDealersByManufacturer(query) {
          return await this.subscriptionService.getDealersByManufacturerCode(
            query.manufacturerCode,
          );
        }
        async exportSubscriptions(res) {
          await this.subscriptionService.exportSubscriptions(res);
        }
        async getSubscription(subscriptionCode) {
          return await this.subscriptionService.findBySubscriptionCode(
            subscriptionCode,
          );
        }
        async createSubscription(dto, req) {
          return await this.subscriptionService.createSubscription(
            dto,
            req.user.name,
          );
        }
        async updateSubscription(subscriptionCode, dto, req) {
          return await this.subscriptionService.updateSubscription(
            subscriptionCode,
            dto,
            req.user.name,
          );
        }
        async toggleStatus(subscriptionCode, req) {
          return await this.subscriptionService.toggleStatus(
            subscriptionCode,
            req.user.name,
          );
        }
        async bulkRemove(dto) {
          return await this.subscriptionService.bulkRemove(dto);
        }
        async remove(subscriptionCode) {
          return await this.subscriptionService.remove(subscriptionCode);
        }
        async removeDealer(subscriptionCode, dealerCode) {
          return await this.subscriptionService.removeDealer(
            subscriptionCode,
            dealerCode,
          );
        }
      };
      exports.SubscriptionController = SubscriptionController;
      __decorate(
        [
          (0, common_1.Get)('manufacturer-dropdown'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Get all manufacturers',
            description:
              'Returns list of manufacturer codes and names. Used for manufacturer selection.',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: get_manufacturer_list_res_dto_1.GetManufacturerListResDto,
            description: 'Manufacturers fetched successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 401,
            description: 'Unauthorized - Invalid or missing JWT token',
          }),
          (0, response_interceptor_1.Response)(
            get_manufacturer_list_res_dto_1.GetManufacturerListResDto,
            'Manufacturers fetched successfully',
          ),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata(
            'design:returntype',
            typeof (_b = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _b
              : Object,
          ),
        ],
        SubscriptionController.prototype,
        'getManufacturerList',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)(),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'List subscriptions with search, filter and pagination',
            description:
              'Lists subscriptions with search by subscription code and manufacturer name, filter by admin code and date range',
          }),
          (0, swagger_1.ApiOkResponse)({
            description: 'List of subscriptions fetched successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'List of subscriptions',
          }),
          (0, swagger_1.ApiResponse)({
            status: 422,
            description: 'Validation failed - Invalid date format',
          }),
          (0, swagger_1.ApiResponse)({
            status: 401,
            description: 'Unauthorized - Invalid or missing JWT token',
          }),
          __param(0, (0, common_1.Query)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_c =
              typeof list_subscription_req_dto_1.ListSubscriptionReqDto !==
                'undefined' &&
              list_subscription_req_dto_1.ListSubscriptionReqDto) === 'function'
              ? _c
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        SubscriptionController.prototype,
        'findAll',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)('dealers-options'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Get dealers by manufacturer code',
            description:
              'Returns list of dealer codes and names for a given manufacturer code. Used for subscription dealer selection.',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: get_dealers_by_manufacturer_res_dto_1.GetDealersByManufacturerResDto,
            description: 'Dealers fetched successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Manufacturer not found',
          }),
          (0, swagger_1.ApiResponse)({
            status: 401,
            description: 'Unauthorized - Invalid or missing JWT token',
          }),
          (0, response_interceptor_1.Response)(
            get_dealers_by_manufacturer_res_dto_1.GetDealersByManufacturerResDto,
            'Dealers fetched successfully',
          ),
          __param(0, (0, common_1.Query)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_d =
              typeof get_dealers_by_manufacturer_req_dto_1.GetDealersByManufacturerReqDto !==
                'undefined' &&
              get_dealers_by_manufacturer_req_dto_1.GetDealersByManufacturerReqDto) ===
            'function'
              ? _d
              : Object,
          ]),
          __metadata(
            'design:returntype',
            typeof (_e = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _e
              : Object,
          ),
        ],
        SubscriptionController.prototype,
        'getDealersByManufacturer',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)('export'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Export subscriptions to Excel',
            description: 'Exports all subscriptions to an Excel file',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Excel file downloaded',
          }),
          __param(0, (0, common_1.Res)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_f =
              typeof express_1.Response !== 'undefined' &&
              express_1.Response) === 'function'
              ? _f
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        SubscriptionController.prototype,
        'exportSubscriptions',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)(':subscriptionCode'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Get subscription by code',
            description: 'Gets a subscription by its subscription code',
          }),
          (0, swagger_1.ApiParam)({
            name: 'subscriptionCode',
            description: 'Subscription code',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: get_subscription_details_response_1.GetSubscriptionDetailsResponseDto,
            description: 'Subscription fetched successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Subscription not found',
          }),
          (0, swagger_1.ApiResponse)({
            status: 401,
            description: 'Unauthorized - Invalid or missing JWT token',
          }),
          (0, response_interceptor_1.Response)(
            get_subscription_details_response_1.GetSubscriptionDetailsResponseDto,
            'Subscription fetched successfully',
          ),
          __param(0, (0, common_1.Param)('subscriptionCode')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata(
            'design:returntype',
            typeof (_g = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _g
              : Object,
          ),
        ],
        SubscriptionController.prototype,
        'getSubscription',
        null,
      );
      __decorate(
        [
          (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
          (0, swagger_1.ApiOperation)({
            summary: 'Create subscription',
            description:
              'Creates a new subscription for a manufacturer. The subscription code is auto-generated. Validates manufacturer existence and ensures invoice number uniqueness.',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: create_subscription_response_dto_1.CreateSubscriptionResponseDto,
            description: 'Subscription created successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Manufacturer not found',
          }),
          (0, swagger_1.ApiResponse)({
            status: 422,
            description: 'Validation failed - Invalid request data',
          }),
          (0, swagger_1.ApiResponse)({
            status: 401,
            description: 'Unauthorized - Invalid or missing JWT token',
          }),
          (0, response_interceptor_1.Response)(
            create_subscription_response_dto_1.CreateSubscriptionResponseDto,
            'Subscription created successfully',
          ),
          (0, common_1.Post)(),
          __param(0, (0, common_1.Body)()),
          __param(1, (0, common_1.Req)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_h =
              typeof create_subscription_dto_1.CreateSubscriptionDto !==
                'undefined' &&
              create_subscription_dto_1.CreateSubscriptionDto) === 'function'
              ? _h
              : Object,
            typeof (_j =
              typeof interface_1.AuthRequest !== 'undefined' &&
              interface_1.AuthRequest) === 'function'
              ? _j
              : Object,
          ]),
          __metadata(
            'design:returntype',
            typeof (_k = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _k
              : Object,
          ),
        ],
        SubscriptionController.prototype,
        'createSubscription',
        null,
      );
      __decorate(
        [
          (0, common_1.Patch)(':subscriptionCode'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Update subscription',
            description:
              'Updates an existing subscription. Validates manufacturer existence if manufacturer code is being updated.',
          }),
          (0, swagger_1.ApiParam)({
            name: 'subscriptionCode',
            description: 'Subscription code',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: update_subscription_response_dto_1.UpdateSubscriptionResponseDto,
            description: 'Subscription updated successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Subscription or manufacturer not found',
          }),
          (0, swagger_1.ApiResponse)({
            status: 422,
            description: 'Validation failed - Invalid request data',
          }),
          (0, swagger_1.ApiResponse)({
            status: 401,
            description: 'Unauthorized - Invalid or missing JWT token',
          }),
          (0, response_interceptor_1.Response)(
            update_subscription_response_dto_1.UpdateSubscriptionResponseDto,
            'Subscription updated successfully',
          ),
          __param(0, (0, common_1.Param)('subscriptionCode')),
          __param(1, (0, common_1.Body)()),
          __param(2, (0, common_1.Req)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            String,
            typeof (_l =
              typeof update_subscription_dto_1.UpdateSubscriptionDto !==
                'undefined' &&
              update_subscription_dto_1.UpdateSubscriptionDto) === 'function'
              ? _l
              : Object,
            typeof (_m =
              typeof interface_1.AuthRequest !== 'undefined' &&
              interface_1.AuthRequest) === 'function'
              ? _m
              : Object,
          ]),
          __metadata(
            'design:returntype',
            typeof (_o = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _o
              : Object,
          ),
        ],
        SubscriptionController.prototype,
        'updateSubscription',
        null,
      );
      __decorate(
        [
          (0, common_1.Patch)(':subscriptionCode/toggle-status'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Toggle subscription status',
            description:
              'Toggles the active/inactive status of a subscription. If currently active, it becomes inactive and vice versa.',
          }),
          (0, swagger_1.ApiParam)({
            name: 'subscriptionCode',
            description: 'Subscription code',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: toggle_status_response_dto_1.ToggleStatusResponseDto,
            description: 'Subscription status toggled successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Subscription not found',
          }),
          (0, swagger_1.ApiResponse)({
            status: 401,
            description: 'Unauthorized - Invalid or missing JWT token',
          }),
          (0, response_interceptor_1.Response)(
            toggle_status_response_dto_1.ToggleStatusResponseDto,
            'Subscription status toggled successfully',
          ),
          __param(0, (0, common_1.Param)('subscriptionCode')),
          __param(1, (0, common_1.Req)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            String,
            typeof (_p =
              typeof interface_1.AuthRequest !== 'undefined' &&
              interface_1.AuthRequest) === 'function'
              ? _p
              : Object,
          ]),
          __metadata(
            'design:returntype',
            typeof (_q = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _q
              : Object,
          ),
        ],
        SubscriptionController.prototype,
        'toggleStatus',
        null,
      );
      __decorate(
        [
          (0, common_1.Delete)('delete-bulk'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Delete multiple subscriptions by codes',
            description:
              'Deletes multiple subscriptions by their subscription codes',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: dto_1.EmptyResDto,
            description: 'Subscriptions deleted successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Subscriptions deleted successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'No subscriptions found with provided codes',
          }),
          (0, swagger_1.ApiResponse)({
            status: 401,
            description: 'Unauthorized - Invalid or missing JWT token',
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'Selected subscription deleted successfully',
          ),
          __param(0, (0, common_1.Body)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_r =
              typeof bulk_delete_subscription_req_dto_1.BulkDeleteSubscriptionReqDto !==
                'undefined' &&
              bulk_delete_subscription_req_dto_1.BulkDeleteSubscriptionReqDto) ===
            'function'
              ? _r
              : Object,
          ]),
          __metadata(
            'design:returntype',
            typeof (_s = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _s
              : Object,
          ),
        ],
        SubscriptionController.prototype,
        'bulkRemove',
        null,
      );
      __decorate(
        [
          (0, common_1.Delete)(':subscriptionCode'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Delete subscription',
            description: 'Deletes a subscription by subscription code',
          }),
          (0, swagger_1.ApiParam)({
            name: 'subscriptionCode',
            description: 'Subscription code',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: dto_1.EmptyResDto,
            description: 'Subscription deleted successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Subscription deleted successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Subscription not found',
          }),
          (0, swagger_1.ApiResponse)({
            status: 401,
            description: 'Unauthorized - Invalid or missing JWT token',
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'Subscription deleted successfully',
          ),
          __param(0, (0, common_1.Param)('subscriptionCode')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata(
            'design:returntype',
            typeof (_t = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _t
              : Object,
          ),
        ],
        SubscriptionController.prototype,
        'remove',
        null,
      );
      __decorate(
        [
          (0, common_1.Delete)(':subscriptionCode/dealer/:dealerCode'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Delete Dealer',
            description:
              'Deletes a dealer from a subscription if no orders exist for that dealer within the subscription period',
          }),
          (0, swagger_1.ApiParam)({
            name: 'subscriptionCode',
            description: 'Subscription code',
            required: true,
          }),
          (0, swagger_1.ApiParam)({
            name: 'dealerCode',
            description: 'Dealer code',
            required: true,
          }),
          (0, swagger_1.ApiOkResponse)({
            type: dto_1.EmptyResDto,
            description: 'Dealer deleted successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Dealer deleted successfully',
          }),
          (0, swagger_1.ApiResponse)({
            status: 404,
            description: 'Dealer not found',
          }),
          (0, swagger_1.ApiResponse)({
            status: 400,
            description:
              'Dealer cannot be deleted because orders exist within subscription period',
          }),
          (0, swagger_1.ApiResponse)({
            status: 401,
            description: 'Unauthorized - Invalid or missing JWT token',
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'Dealer successfully removed from subscription',
          ),
          __param(0, (0, common_1.Param)('subscriptionCode')),
          __param(1, (0, common_1.Param)('dealerCode')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String, String]),
          __metadata(
            'design:returntype',
            typeof (_u = typeof Promise !== 'undefined' && Promise) ===
              'function'
              ? _u
              : Object,
          ),
        ],
        SubscriptionController.prototype,
        'removeDealer',
        null,
      );
      exports.SubscriptionController = SubscriptionController = __decorate(
        [
          (0, swagger_1.ApiTags)('Subscriptions'),
          (0, swagger_1.ApiBearerAuth)(),
          (0, common_1.Controller)('subscriptions'),
          (0, common_1.UseGuards)(auth_1.JwtGuard),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof subscription_service_1.SubscriptionService !==
                'undefined' && subscription_service_1.SubscriptionService) ===
            'function'
              ? _a
              : Object,
          ]),
        ],
        SubscriptionController,
      );

      /***/
    },
    /* 180 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __setModuleDefault =
        (this && this.__setModuleDefault) ||
        (Object.create
          ? function (o, v) {
              Object.defineProperty(o, 'default', {
                enumerable: true,
                value: v,
              });
            }
          : function (o, v) {
              o['default'] = v;
            });
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __importStar =
        (this && this.__importStar) ||
        (function () {
          var ownKeys = function (o) {
            ownKeys =
              Object.getOwnPropertyNames ||
              function (o) {
                var ar = [];
                for (var k in o)
                  if (Object.prototype.hasOwnProperty.call(o, k))
                    ar[ar.length] = k;
                return ar;
              };
            return ownKeys(o);
          };
          return function (mod) {
            if (mod && mod.__esModule) return mod;
            var result = {};
            if (mod != null)
              for (var k = ownKeys(mod), i = 0; i < k.length; i++)
                if (k[i] !== 'default') __createBinding(result, mod, k[i]);
            __setModuleDefault(result, mod);
            return result;
          };
        })();
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SubscriptionService = void 0;
      const common_1 = __webpack_require__(3);
      const repository_1 = __webpack_require__(70);
      const typeorm_1 = __webpack_require__(28);
      const typeorm_2 = __webpack_require__(28);
      const typeorm_3 = __webpack_require__(28);
      const logger_1 = __webpack_require__(104);
      const ExcelJS = __importStar(__webpack_require__(128));
      const whatsapp_service_1 = __webpack_require__(181);
      let SubscriptionService = class SubscriptionService {
        constructor(
          subscriptionRepo,
          manufacturerRepo,
          dealerRepo,
          subscriptionDealerRepo,
          whatsappService,
          dealerOrderRepo,
        ) {
          this.subscriptionRepo = subscriptionRepo;
          this.manufacturerRepo = manufacturerRepo;
          this.dealerRepo = dealerRepo;
          this.subscriptionDealerRepo = subscriptionDealerRepo;
          this.whatsappService = whatsappService;
          this.dealerOrderRepo = dealerOrderRepo;
        }
        async getManufacturerList() {
          try {
            const manufacturers = await this.manufacturerRepo.find({
              select: ['manufacturerCode', 'manufacturerName'],
            });
            return {
              manufacturers: manufacturers.map((m) => ({
                manufacturerCode: m.manufacturerCode,
                manufacturerName: m.manufacturerName,
              })),
            };
          } catch (error) {
            logger_1.Logger.error(error.message, error.stack);
            throw new common_1.BadRequestException(
              'Failed to fetch manufacturer list',
            );
          }
        }
        async generateNewSubscriptionCode() {
          const lastSubscription = await this.subscriptionRepo.findOne({
            order: { subscriptionCode: 'DESC' },
            where: {
              subscriptionCode: (0, typeorm_2.Not)((0, typeorm_1.IsNull)()),
            },
          });
          const lastSubscriptionCode =
            lastSubscription?.subscriptionCode || '0000';
          const newSubscriptionCode = lastSubscriptionCode
            ? parseInt(lastSubscriptionCode) + 1
            : 1;
          return `${newSubscriptionCode.toString().padStart(4, '0')}`;
        }
        async createSubscription(dto, createdBy) {
          try {
            const manufacturer = await this.manufacturerRepo.findOne({
              where: { manufacturerCode: dto.manufacturerCode },
            });
            if (!manufacturer) {
              throw new common_1.NotFoundException('Manufacturer not found');
            }
            const subscriptionCode = await this.generateNewSubscriptionCode();
            const subscription = this.subscriptionRepo.create({
              ...dto,
              subscriptionCode,
              createdBy,
            });
            await this.subscriptionRepo.save(subscription);
            if (
              manufacturer?.whatsappNumber &&
              manufacturer?.whatsappNumber?.trim() !== ''
            ) {
              this.whatsappService
                .sendSubscriptionActivated(manufacturer.whatsappNumber, {
                  contactPerson: manufacturer?.contactPerson || '',
                  manufacturerName: manufacturer?.manufacturerName || '',
                  subscriptionType: subscription?.subscriptionType,
                  subscriptionEndDate: `${subscription?.endDate.getDate().toString().padStart(2, '0')}-${(subscription?.endDate.getMonth() + 1).toString().padStart(2, '0')}-${subscription?.endDate.getFullYear()}`,
                })
                .catch((err) =>
                  logger_1.Logger.error(
                    `Failed to send WhatsApp for subscription ${subscriptionCode}: ${err?.message}`,
                    err?.stack,
                    'SubscriptionService.createSubscription',
                  ),
                );
            } else {
              logger_1.Logger.warn(
                'Whatsapp number not found for manufacturer: ' +
                  manufacturer?.manufacturerCode +
                  ', skipping whatsapp message sending while creating new subscription: ' +
                  subscriptionCode,
              );
            }
            return subscription;
          } catch (error) {
            logger_1.Logger.error(error.message, error.stack);
            throw error;
          }
        }
        async updateSubscription(subscriptionCode, dto, updatedBy) {
          try {
            const subscription = await this.subscriptionRepo.findOne({
              where: { subscriptionCode },
            });
            if (!subscription) {
              throw new common_1.NotFoundException('Subscription not found');
            }
            if (dto.manufacturerCode) {
              const manufacturer = await this.manufacturerRepo.findOne({
                where: { manufacturerCode: dto.manufacturerCode },
              });
              if (!manufacturer) {
                throw new common_1.NotFoundException('Manufacturer not found');
              }
            }
            if (dto?.dealerCodes?.length === 0) {
              await this.subscriptionDealerRepo.delete({
                subscriptionCode,
                manufacturerCode: subscription?.manufacturerCode,
              });
            }
            if (dto?.dealerCodes && dto?.dealerCodes?.length > 0) {
              const [dealers, manufacturer, existingSubsDealers] =
                await Promise.all([
                  this.dealerRepo.find({
                    where: { dealerCode: (0, typeorm_3.In)(dto.dealerCodes) },
                    select: ['dealerCode'],
                  }),
                  this.manufacturerRepo.findOne({
                    where: { manufacturerCode: subscription?.manufacturerCode },
                    select: ['dealerCodes'],
                  }),
                  this.subscriptionDealerRepo.find({
                    where: {
                      subscriptionCode,
                      manufacturerCode: subscription?.manufacturerCode,
                    },
                    select: ['dealerCode'],
                  }),
                ]);
              if (dealers?.length !== dto?.dealerCodes?.length) {
                const foundCodes = new Set(dealers.map((d) => d.dealerCode));
                const invalidCodes = dto?.dealerCodes?.filter(
                  (code) => !foundCodes.has(code),
                );
                throw new common_1.BadRequestException(
                  `Invalid dealer codes: ${invalidCodes.join(', ')}. This dealer code does not exist in the system.`,
                );
              }
              if (manufacturer?.dealerCodes) {
                const manufacturerDealerSet = new Set(manufacturer.dealerCodes);
                const invalidDealers = dto?.dealerCodes?.filter(
                  (code) => !manufacturerDealerSet.has(code),
                );
                if (invalidDealers.length > 0) {
                  throw new common_1.BadRequestException(
                    `Dealers not associated with this manufacturer: ${invalidDealers.join(', ')}`,
                  );
                }
              }
              const existingDlrCodeSet = new Set(
                existingSubsDealers.map((r) => r.dealerCode),
              );
              const incomingDlrCodeSet = new Set(dto?.dealerCodes);
              const dlrCodesToInsert = dto?.dealerCodes?.filter(
                (code) => !existingDlrCodeSet.has(code),
              );
              const dlrCodesToRemove = [...existingDlrCodeSet].filter(
                (code) => !incomingDlrCodeSet.has(code),
              );
              subscription.dealerCodes = dto.dealerCodes;
              await Promise.all([
                dlrCodesToInsert.length > 0
                  ? this.subscriptionDealerRepo.save(
                      dlrCodesToInsert.map((dealerCode) =>
                        this.subscriptionDealerRepo.create({
                          subscriptionCode,
                          manufacturerCode: subscription?.manufacturerCode,
                          dealerCode,
                          isActiveInSubscription: false,
                        }),
                      ),
                    )
                  : Promise.resolve(),
                dlrCodesToRemove.length > 0
                  ? this.subscriptionDealerRepo.delete({
                      subscriptionCode,
                      manufacturerCode: subscription?.manufacturerCode,
                      dealerCode: (0, typeorm_3.In)(dlrCodesToRemove),
                    })
                  : Promise.resolve(),
              ]);
            }
            const updatedSubscription = this.subscriptionRepo.merge(
              subscription,
              {
                ...dto,
                subscriptionPermissions: {
                  ...subscription.subscriptionPermissions,
                  ...dto.subscriptionPermissions,
                },
                updatedBy,
              },
            );
            return await this.subscriptionRepo.save(updatedSubscription);
          } catch (error) {
            logger_1.Logger.error(error.message, error.stack);
            if (error instanceof common_1.NotFoundException) {
              throw error;
            }
            throw new common_1.BadRequestException(error.message);
          }
        }
        async toggleStatus(subscriptionCode, updatedBy) {
          try {
            const subscription = await this.subscriptionRepo.findOne({
              where: { subscriptionCode },
            });
            if (!subscription) {
              throw new common_1.NotFoundException('Subscription not found');
            }
            subscription.isActive = !subscription.isActive;
            subscription.updatedBy = updatedBy;
            const updatedSubscription =
              await this.subscriptionRepo.save(subscription);
            return {
              subscriptionCode: updatedSubscription.subscriptionCode,
              isActive: updatedSubscription.isActive,
            };
          } catch (error) {
            logger_1.Logger.error(error.message, error.stack);
            if (error instanceof common_1.NotFoundException) {
              throw error;
            }
            throw new common_1.BadRequestException(error.message);
          }
        }
        async remove(subscriptionCode) {
          try {
            const subscription = await this.subscriptionRepo.findOne({
              where: { subscriptionCode },
            });
            if (!subscription) {
              throw new common_1.NotFoundException('Subscription not found');
            }
            if (
              subscription?.dealerCodes &&
              subscription.dealerCodes.length > 0
            ) {
              throw new common_1.BadRequestException(
                `Cannot remove subscription because it has associated dealers. Please remove associated dealers first.`,
              );
            }
            await this.subscriptionRepo.remove(subscription);
            await this.subscriptionDealerRepo.delete({
              subscriptionCode,
              manufacturerCode: subscription.manufacturerCode,
            });
            return;
          } catch (error) {
            logger_1.Logger.error(error.message, error.stack);
            if (error instanceof common_1.NotFoundException) {
              throw error;
            }
            throw new common_1.BadRequestException(error.message);
          }
        }
        async bulkRemove(dto) {
          try {
            const subscriptions = await this.subscriptionRepo.find({
              where: {
                subscriptionCode: (0, typeorm_3.In)(dto.subscriptionCodes),
              },
            });
            for (const subscription of subscriptions) {
              if (
                subscription?.dealerCodes &&
                subscription.dealerCodes.length > 0
              ) {
                throw new common_1.BadRequestException(
                  `Cannot remove subscription ${subscription.subscriptionCode} because it has associated dealers. Please remove associated dealers first.`,
                );
              }
            }
            await this.subscriptionRepo.remove(subscriptions);
            return;
          } catch (error) {
            logger_1.Logger.error(error.message, error.stack);
            if (error instanceof common_1.NotFoundException) {
              throw error;
            }
            throw new common_1.BadRequestException(error.message);
          }
        }
        isValidDate(dateString) {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return false;
          const [year, month, day] = dateString.split('-').map(Number);
          const date = new Date(year, month - 1, day);
          return (
            date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day
          );
        }
        async findAll(query) {
          try {
            const {
              search,
              adminCode,
              manufacturerCode,
              startDate,
              endDate,
              sortBy = 'subscriptionCode',
              sortOrder = 'ASC',
              page = 1,
              limit = 10,
            } = query;
            if (startDate && !this.isValidDate(startDate)) {
              throw new common_1.UnprocessableEntityException(
                'startDate must be a valid date in YYYY-MM-DD format',
              );
            }
            if (endDate && !this.isValidDate(endDate)) {
              throw new common_1.UnprocessableEntityException(
                'endDate must be a valid date in YYYY-MM-DD format',
              );
            }
            const queryBuilder =
              this.subscriptionRepo.createQueryBuilder('subscription');
            queryBuilder.leftJoin(
              'MNUFCTR_MAST',
              'manufacturer',
              'subscription.MNF_CODE = manufacturer.MNF_CODE',
            );
            if (
              search &&
              search?.length > 0 &&
              search !== 'undefined' &&
              search !== 'null'
            ) {
              queryBuilder.andWhere(
                `(
            LOWER(subscription.subscriptionCode) LIKE LOWER(:search)
            OR LOWER(manufacturer.MNF_NAME) LIKE LOWER(:search)
            OR LOWER(CAST(subscription.ALLOW_DLRSNO AS CHAR)) LIKE LOWER(:search)
            OR LOWER(subscription.SUBS_TYPE) LIKE LOWER(:search)
            OR LOWER(subscription.INVC_NMBR) LIKE LOWER(:search)
            OR LOWER(CAST(subscription.START_DATE AS CHAR)) LIKE LOWER(:search)
            OR LOWER(CAST(subscription.END_DATE AS CHAR)) LIKE LOWER(:search)
          )`,
                { search: `%${search}%` },
              );
            }
            if (
              adminCode &&
              adminCode?.length > 0 &&
              adminCode !== 'undefined' &&
              adminCode !== 'null'
            ) {
              const whereMethod = search ? 'andWhere' : 'where';
              queryBuilder[whereMethod]('subscription.createdBy = :adminCode', {
                adminCode,
              });
            }
            if (
              manufacturerCode &&
              manufacturerCode?.length > 0 &&
              manufacturerCode !== 'undefined' &&
              manufacturerCode !== 'null'
            ) {
              const whereMethod = search || adminCode ? 'andWhere' : 'where';
              queryBuilder[whereMethod](
                'subscription.manufacturerCode = :manufacturerCode',
                {
                  manufacturerCode,
                },
              );
            }
            if (startDate || endDate) {
              const formattedStartDate = `${startDate} 00:00:00`;
              const formattedEndDate = `${endDate} 23:59:59`;
              const whereMethod =
                search || adminCode || manufacturerCode ? 'andWhere' : 'where';
              if (startDate && endDate) {
                queryBuilder[whereMethod](
                  'subscription.createdAt BETWEEN :startDate AND :endDate',
                  { startDate: formattedStartDate, endDate: formattedEndDate },
                );
              } else if (startDate) {
                queryBuilder[whereMethod](
                  'subscription.createdAt >= :startDate',
                  {
                    startDate: formattedStartDate,
                  },
                );
              } else if (endDate) {
                queryBuilder[whereMethod](
                  'subscription.createdAt <= :endDate',
                  {
                    endDate: formattedEndDate,
                  },
                );
              }
            }
            queryBuilder.orderBy(`subscription.${sortBy}`, sortOrder);
            queryBuilder.skip((page - 1) * limit).take(limit);
            const [subscriptions, total] = await queryBuilder.getManyAndCount();
            const subscriptionCodes = [
              ...new Set(
                subscriptions
                  .map((sub) => sub.subscriptionCode)
                  .filter((code) => code),
              ),
            ];
            const activeDealersCountMap = new Map();
            if (subscriptionCodes.length > 0) {
              const activeDealerCounts = await this.subscriptionDealerRepo
                .createQueryBuilder('subscriptionDealer')
                .select(
                  'subscriptionDealer.subscriptionCode',
                  'subscriptionCode',
                )
                .addSelect('COUNT(subscriptionDealer.id)', 'activeDealersCount')
                .where(
                  'subscriptionDealer.subscriptionCode IN (:...subscriptionCodes)',
                  {
                    subscriptionCodes,
                  },
                )
                .andWhere(
                  'subscriptionDealer.isActiveInSubscription = :isActive',
                  {
                    isActive: true,
                  },
                )
                .groupBy('subscriptionDealer.subscriptionCode')
                .getRawMany();
              activeDealerCounts.forEach((row) => {
                activeDealersCountMap.set(
                  String(row.subscriptionCode),
                  Number(row.activeDealersCount ?? 0) || 0,
                );
              });
            }
            const manufacturerCodes = [
              ...new Set(
                subscriptions
                  .map((sub) => sub.manufacturerCode)
                  .filter((code) => code),
              ),
            ];
            const manufacturersMap = new Map();
            if (manufacturerCodes.length > 0) {
              const manufacturers = await this.manufacturerRepo.find({
                where: manufacturerCodes.map((code) => ({
                  manufacturerCode: code,
                })),
                select: ['manufacturerCode', 'manufacturerName'],
              });
              manufacturers.forEach((m) => {
                manufacturersMap.set(m.manufacturerCode, m.manufacturerName);
              });
            }
            const data = subscriptions.map((subscription) => ({
              ...subscription,
              manufacturerName:
                manufacturersMap.get(subscription.manufacturerCode) || null,
              numberOfActiveDealers:
                activeDealersCountMap.get(subscription.subscriptionCode) || 0,
            }));
            return {
              isError: false,
              message: 'List of subscriptions fetched successfully',
              data,
              meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
              },
            };
          } catch (error) {
            logger_1.Logger.error(error.message, error.stack);
            if (
              error instanceof common_1.NotFoundException ||
              error instanceof common_1.UnprocessableEntityException
            ) {
              throw error;
            }
            throw new common_1.BadRequestException(error.message);
          }
        }
        async findBySubscriptionCode(subscriptionCode) {
          try {
            const subscription = await this.subscriptionRepo.findOne({
              where: { subscriptionCode },
            });
            if (!subscription) {
              throw new common_1.NotFoundException('Subscription not found');
            }
            const manufacturer = await this.manufacturerRepo.findOne({
              where: { manufacturerCode: subscription.manufacturerCode },
            });
            if (!manufacturer) {
              throw new common_1.NotFoundException('Manufacturer not found');
            }
            let dealers = [];
            if (
              subscription?.dealerCodes &&
              subscription.dealerCodes.length !== 0
            ) {
              dealers = await this.dealerRepo.find({
                where: {
                  dealerCode: (0, typeorm_3.In)(subscription?.dealerCodes),
                },
              });
            }
            return {
              ...subscription,
              manufacturerName: manufacturer.manufacturerName,
              activeDealerCount: dealers.filter((dealer) => dealer.isActive)
                .length,
              inactiveDealerCount: dealers.filter((dealer) => !dealer.isActive)
                .length,
              dealers: dealers.map((dealer) => ({
                dealerCode: dealer.dealerCode,
                dealerName: dealer.dealerName,
                mobileNumber: dealer.mobileNumber,
                isActive: dealer.isActive,
                gstNumber: dealer.gstNumber,
                email: dealer.email,
                contactPerson: dealer.contactPerson,
                whatsappNumber: dealer.whatsappNumber,
                createdAt: dealer.createdAt,
                updatedAt: dealer.updatedAt,
              })),
            };
          } catch (error) {
            logger_1.Logger.error(error.message, error.stack);
            if (error instanceof common_1.NotFoundException) {
              throw error;
            }
            throw new common_1.BadRequestException(error.message);
          }
        }
        async getDealersByManufacturerCode(manufacturerCode) {
          try {
            const manufacturer = await this.manufacturerRepo.findOne({
              where: { manufacturerCode },
            });
            if (!manufacturer) {
              throw new common_1.NotFoundException('Manufacturer not found');
            }
            let allDealers = [];
            if (
              manufacturer?.dealerCodes &&
              manufacturer.dealerCodes.length !== 0
            ) {
              allDealers = await this.dealerRepo.find({
                select: ['dealerCode', 'dealerName'],
                where: {
                  dealerCode: (0, typeorm_3.In)(manufacturer.dealerCodes),
                },
              });
            }
            return {
              dealers: allDealers.map((dealer) => ({
                dealerCode: dealer.dealerCode,
                dealerName: dealer.dealerName,
              })),
            };
          } catch (error) {
            logger_1.Logger.error(error.message, error.stack);
            if (error instanceof common_1.NotFoundException) {
              throw error;
            }
            throw new common_1.BadRequestException(error.message);
          }
        }
        async exportSubscriptions(res) {
          try {
            const queryBuilder =
              this.subscriptionRepo.createQueryBuilder('subscription');
            queryBuilder.leftJoin(
              'MNUFCTR_MAST',
              'manufacturer',
              'subscription.MNF_CODE = manufacturer.MNF_CODE',
            );
            queryBuilder.select([
              'subscription.SUBS_CODE AS subscriptionCode',
              'manufacturer.MNF_NAME AS manufacturerName',
              'subscription.ALLOW_DLRSNO AS allowDealersNo',
              'subscription.SUBS_TYPE AS subscriptionType',
              'subscription.START_DATE AS startDate',
              'subscription.END_DATE AS endDate',
              'subscription.INVC_NMBR AS invoiceNumber',
              'subscription.IS_ACTIVE AS isActive',
              'subscription.CREATED_AT AS createdAt',
              'subscription.CREATED_BY AS createdBy',
            ]);
            const subscriptions = await queryBuilder.getRawMany();
            const workbook = new ExcelJS.Workbook();
            const worksheet = workbook.addWorksheet('Subscriptions');
            worksheet.columns = [
              { header: 'SR. NO.', key: 'srNo', width: 10 },
              { header: 'CODE', key: 'subscriptionCode', width: 20 },
              {
                header: 'MANUFACTURER NAME',
                key: 'manufacturerName',
                width: 30,
              },
              {
                header: 'NUMBER OF DEALERS',
                key: 'numberOfDealers',
                width: 20,
              },
              {
                header: 'SUBSCRIPTION TYPE',
                key: 'subscriptionType',
                width: 20,
              },
              { header: 'START DATE', key: 'startDate', width: 20 },
              { header: 'END DATE', key: 'endDate', width: 20 },
              { header: 'INVOICE NUMBER', key: 'invoiceNumber', width: 20 },
              { header: 'STATUS', key: 'status', width: 15 },
              { header: 'CREATED AT', key: 'createdAt', width: 20 },
              { header: 'CREATED BY', key: 'createdBy', width: 20 },
            ];
            subscriptions.forEach((sub, index) => {
              worksheet.addRow({
                srNo: index + 1,
                subscriptionCode: sub.subscriptionCode,
                manufacturerName: sub.manufacturerName ?? '-',
                numberOfDealers: sub.allowDealersNo ?? 0,
                subscriptionType: sub.subscriptionType,
                startDate: sub.startDate
                  ? new Date(sub.startDate).toISOString().split('T')[0]
                  : '-',
                endDate: sub.endDate
                  ? new Date(sub.endDate).toISOString().split('T')[0]
                  : '-',
                invoiceNumber: sub.invoiceNumber ?? '-',
                status: sub.isActive ? 'ACTIVE' : 'INACTIVE',
                createdAt: sub.createdAt
                  ? new Date(sub.createdAt).toISOString().split('T')[0]
                  : '-',
                createdBy: sub.createdBy ?? '-',
              });
            });
            res.setHeader(
              'Content-Type',
              'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            );
            res.setHeader(
              'Content-Disposition',
              'attachment; filename=subscriptions.xlsx',
            );
            await workbook.xlsx.write(res);
            res.end();
          } catch (error) {
            logger_1.Logger.error(error.message, error.stack);
            throw new common_1.BadRequestException(
              'Failed to export subscriptions',
            );
          }
        }
        async removeDealer(subscriptionCode, dealerCode) {
          try {
            const subscription = await this.subscriptionRepo.findOne({
              where: { subscriptionCode },
            });
            if (!subscription) {
              throw new common_1.NotFoundException('Subscription not found');
            }
            if (
              !subscription.dealerCodes ||
              !subscription.dealerCodes.includes(dealerCode)
            ) {
              throw new common_1.BadRequestException(
                'Dealer not found in this subscription',
              );
            }
            const startDate = new Date(subscription.startDate);
            startDate.setHours(0, 0, 0, 0);
            const endDate = new Date(subscription.endDate);
            endDate.setHours(23, 59, 59, 999);
            const orderExists = await this.dealerOrderRepo
              .createQueryBuilder('dealerOrder')
              .where('dealerOrder.manufacturerCode = :manufacturerCode', {
                manufacturerCode: subscription.manufacturerCode,
              })
              .andWhere('dealerOrder.dealerCode = :dealerCode', { dealerCode })
              .andWhere('dealerOrder.orderDate BETWEEN :start AND :end', {
                start: startDate,
                end: endDate,
              })
              .getOne();
            if (orderExists) {
              throw new common_1.BadRequestException(
                'Dealer cannot be deleted because orders exist within subscription period',
              );
            }
            let dealers = subscription.dealerCodes || [];
            dealers = dealers.filter((code) => code !== dealerCode);
            subscription.dealerCodes = dealers;
            await this.subscriptionRepo.save(subscription);
            await this.subscriptionDealerRepo.delete({
              subscriptionCode,
              manufacturerCode: subscription.manufacturerCode,
              dealerCode,
            });
          } catch (error) {
            logger_1.Logger.error(error.message, error.stack);
            throw error;
          }
        }
      };
      exports.SubscriptionService = SubscriptionService;
      exports.SubscriptionService = SubscriptionService = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof repository_1.SubscriptionRepository !== 'undefined' &&
              repository_1.SubscriptionRepository) === 'function'
              ? _a
              : Object,
            typeof (_b =
              typeof repository_1.ManufacturerRepository !== 'undefined' &&
              repository_1.ManufacturerRepository) === 'function'
              ? _b
              : Object,
            typeof (_c =
              typeof repository_1.DealerRepository !== 'undefined' &&
              repository_1.DealerRepository) === 'function'
              ? _c
              : Object,
            typeof (_d =
              typeof repository_1.SubscriptionDealerRepository !==
                'undefined' && repository_1.SubscriptionDealerRepository) ===
            'function'
              ? _d
              : Object,
            typeof (_e =
              typeof whatsapp_service_1.WhatsAppService !== 'undefined' &&
              whatsapp_service_1.WhatsAppService) === 'function'
              ? _e
              : Object,
            typeof (_f =
              typeof repository_1.DealerOrderRepository !== 'undefined' &&
              repository_1.DealerOrderRepository) === 'function'
              ? _f
              : Object,
          ]),
        ],
        SubscriptionService,
      );

      /***/
    },
    /* 181 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var __importDefault =
        (this && this.__importDefault) ||
        function (mod) {
          return mod && mod.__esModule ? mod : { default: mod };
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.WhatsAppService = void 0;
      const common_1 = __webpack_require__(3);
      const config_1 = __webpack_require__(5);
      const axios_1 = __importDefault(__webpack_require__(182));
      const logger_1 = __webpack_require__(104);
      const enum_1 = __webpack_require__(7);
      let WhatsAppService = class WhatsAppService {
        constructor(configService) {
          this.configService = configService;
          const phoneNumberId = this.configService.get(
            'whatsapp.phoneNumberId',
          );
          const apiVersion = this.configService.get('whatsapp.apiVersion');
          this.apiUrl = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;
          this.accessToken = this.configService.get('whatsapp.accessToken');
        }
        onModuleInit() {
          const phoneNumberId = this.configService.get(
            'whatsapp.phoneNumberId',
          );
          const accessToken = this.configService.get('whatsapp.accessToken');
          if (!phoneNumberId) {
            logger_1.Logger.warn(
              'WHATSAPP_PHONE_NUMBER_ID is not configured. WhatsApp messages will fail.',
              'WhatsAppService',
            );
          }
          if (!accessToken) {
            logger_1.Logger.warn(
              'WHATSAPP_ACCESS_TOKEN is not configured. WhatsApp messages will fail.',
              'WhatsAppService',
            );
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
            logger_1.Logger.log(
              `WhatsApp template "${options.template.name}" sent to ${options.to}`,
              'WhatsAppService.sendTemplate',
            );
            return response.data;
          } catch (error) {
            if (error?.response?.data?.error?.message) {
              logger_1.Logger.error(
                `WhatsApp template "${options.template.name}" sending failed: ${error?.response?.data?.error?.message}`,
                'WhatsAppService.sendTemplate',
              );
            }
            throw error;
          }
        }
        async sendSubscriptionActivated(to, params) {
          const template = this.buildTemplate(
            enum_1.WhatsAppTemplateName.SUBSCRIPTION_ACTIVATED,
            [
              params.contactPerson,
              params.manufacturerName,
              params.subscriptionType.toString(),
              params.subscriptionEndDate,
            ],
          );
          return this.sendTemplate({ to, template });
        }
        async sendPriceListUploadToDealer(to, params) {
          const template = this.buildTemplate(
            enum_1.WhatsAppTemplateName.DMS_PRICE_LIST_UPLOAD,
            [
              params.contactPerson,
              params.manufacturerName,
              params.effectiveDate,
            ],
          );
          return this.sendTemplate({ to, template });
        }
        async sendDmsNewDocumentsUploaded(to, params) {
          const template = this.buildTemplate(
            enum_1.WhatsAppTemplateName.DMS_NEW_DOCUMENTS_UPLOADED,
            [
              params.contactPerson,
              params.manufacturerName,
              params.documentType,
              params.uploadDate,
            ],
          );
          return this.sendTemplate({ to, template });
        }
        async sendDmsComplaintCreated(to, params) {
          const template = this.buildTemplate(
            enum_1.WhatsAppTemplateName.DMS_COMPLAINT_CREATED,
            [
              params.contactPerson,
              params.complaintNumber,
              params.dealerName,
              params.complaintDate,
              params.manufacturerName,
            ],
          );
          return this.sendTemplate({ to, template });
        }
        async sendComplaintStatusUpdatedNotification(to, params) {
          const template = this.buildTemplate(
            enum_1.WhatsAppTemplateName.DMS_COMPLAINT_STATUS_UPDATED,
            [
              params.contactPerson,
              params.complaintNumber,
              params.dealerName,
              params.complaintStatus,
              params.updatedDate,
              params.manufacturerName,
            ],
          );
          return this.sendTemplate({ to, template });
        }
        async sendComplaintActionUpdatedNotification(to, params) {
          const template = this.buildTemplate(
            enum_1.WhatsAppTemplateName.DMS_COMPLAINT_ACTION_UPDATED,
            [
              params.contactPerson,
              params.complaintNumber,
              params.dealerName,
              params.complaintStatus,
              params.actionLogDescription,
              params.actionDate,
              params.manufacturerName,
            ],
          );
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
          const template = this.buildTemplate(
            enum_1.WhatsAppTemplateName.DMS_ACCOUNT_APPROVED,
            [
              params.contactPersonDealerName,
              params.email,
              params.manufacturerName,
              params.approvalDate,
            ],
          );
          return this.sendTemplate({ to, template });
        }
        async sendDealerRequestRejected(to, params) {
          const template = this.buildTemplate(
            enum_1.WhatsAppTemplateName.DMS_ACCOUNT_REJECTED,
            [
              params.contactPersonDealerName,
              params.email,
              params.manufacturerName,
              params.rejectionDate,
            ],
          );
          return this.sendTemplate({ to, template });
        }
        async sendSubscriptionAllottedToDealerAndManufacturer(to, params) {
          const template = this.buildTemplate(
            enum_1.WhatsAppTemplateName.DMS_SUBSCRIPTION_ALLOTTED,
            [
              params.contactPerson,
              params.email,
              params.manufacturerOrDealerName,
              params.subscriptionType.toString(),
              params.allotmentDate,
            ],
          );
          return this.sendTemplate({ to, template });
        }
        async sendDeliveryOrderCreated(to, params) {
          const template = this.buildTemplate(
            enum_1.WhatsAppTemplateName.DMS_DELIVERY_ORDER_CREATED,
            [
              params.contactPerson,
              params.dealerName,
              params.orderNumber,
              params.deliveryOrderNumber,
              params.deliveryOrderDate,
              params.deliveryOrderQuantity,
              params.manufacturerName,
            ],
          );
          return this.sendTemplate({ to, template });
        }
      };
      exports.WhatsAppService = WhatsAppService;
      exports.WhatsAppService = WhatsAppService = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof config_1.ConfigService !== 'undefined' &&
              config_1.ConfigService) === 'function'
              ? _a
              : Object,
          ]),
        ],
        WhatsAppService,
      );

      /***/
    },
    /* 182 */
    /***/ (module) => {
      module.exports = require('axios');

      /***/
    },
    /* 183 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.CreateSubscriptionDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const enum_1 = __webpack_require__(7);
      const interface_1 = __webpack_require__(30);
      const class_validator_1 = __webpack_require__(138);
      const class_transformer_1 = __webpack_require__(115);
      class CreateSubscriptionDto {}
      exports.CreateSubscriptionDto = CreateSubscriptionDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Manufacturer code',
            example: 'MNF001',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata('design:type', String),
        ],
        CreateSubscriptionDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Allowed dealers number',
            example: 100,
          }),
          (0, class_validator_1.IsNumber)(),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata('design:type', Number),
        ],
        CreateSubscriptionDto.prototype,
        'allowedDealersNumber',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Subscription type',
            example: enum_1.SubscriptionTypeEnum.YEARLY,
          }),
          (0, class_validator_1.IsEnum)(enum_1.SubscriptionTypeEnum),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata(
            'design:type',
            typeof (_a =
              typeof enum_1.SubscriptionTypeEnum !== 'undefined' &&
              enum_1.SubscriptionTypeEnum) === 'function'
              ? _a
              : Object,
          ),
        ],
        CreateSubscriptionDto.prototype,
        'subscriptionType',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Start date',
            example: '2026-01-01',
          }),
          (0, class_validator_1.IsDate)(),
          (0, class_transformer_1.Type)(() => Date),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        CreateSubscriptionDto.prototype,
        'startDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'End date',
            example: '2026-01-01',
          }),
          (0, class_validator_1.IsDate)(),
          (0, class_transformer_1.Type)(() => Date),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        CreateSubscriptionDto.prototype,
        'endDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Invoice number',
            example: 'INV001',
          }),
          (0, class_validator_1.IsString)(),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata('design:type', String),
        ],
        CreateSubscriptionDto.prototype,
        'invoiceNumber',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Invoice date',
            example: '2026-01-01',
          }),
          (0, class_validator_1.IsDate)(),
          (0, class_transformer_1.Type)(() => Date),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        CreateSubscriptionDto.prototype,
        'invoiceDate',
        void 0,
      );
      __decorate(
        [
          (0, class_validator_1.IsArray)(),
          (0, class_validator_1.IsString)({ each: true }),
          (0, class_validator_1.IsOptional)(),
          __metadata('design:type', Array),
        ],
        CreateSubscriptionDto.prototype,
        'dealerCodes',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Subscription permissions',
            example: {
              orderEntryAccess: true,
              orderReportAccess: true,
              outstandingReportAccess: true,
              ledgerReportAccess: true,
              complaintManagementAccess: true,
              chatbotAccess: true,
            },
          }),
          (0, class_validator_1.IsObject)(),
          (0, class_validator_1.IsNotEmpty)(),
          __metadata(
            'design:type',
            typeof (_e =
              typeof interface_1.SubscriptionPermissions !== 'undefined' &&
              interface_1.SubscriptionPermissions) === 'function'
              ? _e
              : Object,
          ),
        ],
        CreateSubscriptionDto.prototype,
        'subscriptionPermissions',
        void 0,
      );

      /***/
    },
    /* 184 */
    /***/ (__unused_webpack_module, exports, __webpack_require__) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.UpdateSubscriptionDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const create_subscription_dto_1 = __webpack_require__(183);
      class UpdateSubscriptionDto extends (0, swagger_1.PartialType)(
        create_subscription_dto_1.CreateSubscriptionDto,
      ) {}
      exports.UpdateSubscriptionDto = UpdateSubscriptionDto;

      /***/
    },
    /* 185 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ListSubscriptionReqDto = exports.SortOrder = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      const class_validator_1 = __webpack_require__(138);
      var SortOrder;
      (function (SortOrder) {
        SortOrder['ASC'] = 'ASC';
        SortOrder['DESC'] = 'DESC';
      })(SortOrder || (exports.SortOrder = SortOrder = {}));
      class ListSubscriptionReqDto {
        constructor() {
          this.page = 1;
          this.limit = 10;
          this.sortBy = 'subscriptionCode';
          this.sortOrder = SortOrder.ASC;
        }
      }
      exports.ListSubscriptionReqDto = ListSubscriptionReqDto;
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Search Subscription by all fields',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListSubscriptionReqDto.prototype,
        'search',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Created By User Name (Admin Code)',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListSubscriptionReqDto.prototype,
        'adminCode',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Manufacturer code to filter by',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListSubscriptionReqDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Start Date (YYYY-MM-DD)',
          }),
          (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
            message: 'startDate must be in YYYY-MM-DD format',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListSubscriptionReqDto.prototype,
        'startDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'End Date (YYYY-MM-DD)',
          }),
          (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
            message: 'endDate must be in YYYY-MM-DD format',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListSubscriptionReqDto.prototype,
        'endDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Page number (default: 1)',
            default: 1,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_transformer_1.Type)(() => Number),
          (0, class_validator_1.IsInt)(),
          (0, class_validator_1.Min)(1),
          __metadata('design:type', Number),
        ],
        ListSubscriptionReqDto.prototype,
        'page',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Items per page (default: 10)',
            default: 10,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_transformer_1.Type)(() => Number),
          (0, class_validator_1.IsInt)(),
          (0, class_validator_1.Min)(1),
          __metadata('design:type', Number),
        ],
        ListSubscriptionReqDto.prototype,
        'limit',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Sort by field',
            default: 'subscriptionCode',
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        ListSubscriptionReqDto.prototype,
        'sortBy',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            description: 'Sort order',
            enum: SortOrder,
            default: SortOrder.ASC,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsEnum)(SortOrder),
          __metadata('design:type', String),
        ],
        ListSubscriptionReqDto.prototype,
        'sortOrder',
        void 0,
      );

      /***/
    },
    /* 186 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d, _e, _f, _g;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.CreateSubscriptionResponseDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      const enum_1 = __webpack_require__(7);
      const interface_1 = __webpack_require__(30);
      class CreateSubscriptionResponseDto {}
      exports.CreateSubscriptionResponseDto = CreateSubscriptionResponseDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '0001' }),
          __metadata('design:type', String),
        ],
        CreateSubscriptionResponseDto.prototype,
        'subscriptionCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'MNF001' }),
          __metadata('design:type', String),
        ],
        CreateSubscriptionResponseDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 100 }),
          __metadata('design:type', Number),
        ],
        CreateSubscriptionResponseDto.prototype,
        'allowedDealersNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: enum_1.SubscriptionTypeEnum.YEARLY,
            enum: enum_1.SubscriptionTypeEnum,
          }),
          __metadata(
            'design:type',
            typeof (_a =
              typeof enum_1.SubscriptionTypeEnum !== 'undefined' &&
              enum_1.SubscriptionTypeEnum) === 'function'
              ? _a
              : Object,
          ),
        ],
        CreateSubscriptionResponseDto.prototype,
        'subscriptionType',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-01-01T00:00:00.000Z' }),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        CreateSubscriptionResponseDto.prototype,
        'startDate',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-12-31T23:59:59.999Z' }),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        CreateSubscriptionResponseDto.prototype,
        'endDate',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'INV001' }),
          __metadata('design:type', String),
        ],
        CreateSubscriptionResponseDto.prototype,
        'invoiceNumber',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: false }),
          __metadata('design:type', Boolean),
        ],
        CreateSubscriptionResponseDto.prototype,
        'isVerified',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-01-01T00:00:00.000Z' }),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        CreateSubscriptionResponseDto.prototype,
        'invoiceDate',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            example: {
              orderEntryAccess: true,
              orderReportAccess: true,
              outstandingReportAccess: true,
              ledgerReportAccess: true,
              complaintManagementAccess: true,
              chatbotAccess: true,
            },
          }),
          __metadata(
            'design:type',
            typeof (_e =
              typeof interface_1.SubscriptionPermissions !== 'undefined' &&
              interface_1.SubscriptionPermissions) === 'function'
              ? _e
              : Object,
          ),
        ],
        CreateSubscriptionResponseDto.prototype,
        'subscriptionPermissions',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: true }),
          __metadata('design:type', Boolean),
        ],
        CreateSubscriptionResponseDto.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'ADMIN NAME' }),
          __metadata('design:type', String),
        ],
        CreateSubscriptionResponseDto.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiPropertyOptional)({ example: null }),
          __metadata('design:type', Object),
        ],
        CreateSubscriptionResponseDto.prototype,
        'updatedBy',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-01-02T04:34:12.009Z' }),
          __metadata(
            'design:type',
            typeof (_f = typeof Date !== 'undefined' && Date) === 'function'
              ? _f
              : Object,
          ),
        ],
        CreateSubscriptionResponseDto.prototype,
        'createdAt',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '2026-01-02T04:34:12.009Z' }),
          __metadata(
            'design:type',
            typeof (_g = typeof Date !== 'undefined' && Date) === 'function'
              ? _g
              : Object,
          ),
        ],
        CreateSubscriptionResponseDto.prototype,
        'updatedAt',
        void 0,
      );

      /***/
    },
    /* 187 */
    /***/ (__unused_webpack_module, exports, __webpack_require__) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.UpdateSubscriptionResponseDto = void 0;
      const create_subscription_response_dto_1 = __webpack_require__(186);
      class UpdateSubscriptionResponseDto
        extends create_subscription_response_dto_1.CreateSubscriptionResponseDto {}
      exports.UpdateSubscriptionResponseDto = UpdateSubscriptionResponseDto;

      /***/
    },
    /* 188 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ToggleStatusResponseDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      class ToggleStatusResponseDto {}
      exports.ToggleStatusResponseDto = ToggleStatusResponseDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: '0001' }),
          __metadata('design:type', String),
        ],
        ToggleStatusResponseDto.prototype,
        'subscriptionCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: true }),
          __metadata('design:type', Boolean),
        ],
        ToggleStatusResponseDto.prototype,
        'isActive',
        void 0,
      );

      /***/
    },
    /* 189 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.BulkDeleteSubscriptionReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      class BulkDeleteSubscriptionReqDto {}
      exports.BulkDeleteSubscriptionReqDto = BulkDeleteSubscriptionReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Array of subscription codes to delete',
            type: [String],
            example: ['0001', '0002', '0003'],
          }),
          (0, class_validator_1.IsArray)(),
          (0, class_validator_1.ArrayMinSize)(1, {
            message: 'At least one subscription code is required',
          }),
          (0, class_validator_1.IsString)({ each: true }),
          __metadata('design:type', Array),
        ],
        BulkDeleteSubscriptionReqDto.prototype,
        'subscriptionCodes',
        void 0,
      );

      /***/
    },
    /* 190 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.GetSubscriptionDetailsResponseDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const create_subscription_response_dto_1 = __webpack_require__(186);
      const swagger_1 = __webpack_require__(112);
      const res_1 = __webpack_require__(162);
      class GetSubscriptionDetailsResponseDto
        extends create_subscription_response_dto_1.CreateSubscriptionResponseDto {}
      exports.GetSubscriptionDetailsResponseDto =
        GetSubscriptionDetailsResponseDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            type: String,
            example: 'KIA INTERNATIONAL',
          }),
          __metadata('design:type', String),
        ],
        GetSubscriptionDetailsResponseDto.prototype,
        'manufacturerName',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ type: Number, example: 10 }),
          __metadata('design:type', Number),
        ],
        GetSubscriptionDetailsResponseDto.prototype,
        'activeDealerCount',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ type: Number, example: 10 }),
          __metadata('design:type', Number),
        ],
        GetSubscriptionDetailsResponseDto.prototype,
        'inactiveDealerCount',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ type: [res_1.GetDealerResDto] }),
          __metadata('design:type', Array),
        ],
        GetSubscriptionDetailsResponseDto.prototype,
        'dealers',
        void 0,
      );

      /***/
    },
    /* 191 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.GetDealersByManufacturerResDto = exports.DealerOptionDto = void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      class DealerOptionDto {}
      exports.DealerOptionDto = DealerOptionDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'MD0001' }),
          __metadata('design:type', String),
        ],
        DealerOptionDto.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'Metro Auto Dealers' }),
          __metadata('design:type', String),
        ],
        DealerOptionDto.prototype,
        'dealerName',
        void 0,
      );
      class GetDealersByManufacturerResDto {}
      exports.GetDealersByManufacturerResDto = GetDealersByManufacturerResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            type: [DealerOptionDto],
            description: 'List of dealers associated with the manufacturer',
          }),
          __metadata('design:type', Array),
        ],
        GetDealersByManufacturerResDto.prototype,
        'dealers',
        void 0,
      );

      /***/
    },
    /* 192 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.GetDealersByManufacturerReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      class GetDealersByManufacturerReqDto {}
      exports.GetDealersByManufacturerReqDto = GetDealersByManufacturerReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            description: 'Manufacturer code to filter dealers',
            example: 'TSI0001',
          }),
          (0, class_validator_1.IsNotEmpty)(),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        GetDealersByManufacturerReqDto.prototype,
        'manufacturerCode',
        void 0,
      );

      /***/
    },
    /* 193 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.GetManufacturerListResDto = exports.ManufacturerOptionDto =
        void 0;
      const class_transformer_1 = __webpack_require__(115);
      const swagger_1 = __webpack_require__(112);
      class ManufacturerOptionDto {}
      exports.ManufacturerOptionDto = ManufacturerOptionDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'MF0001' }),
          __metadata('design:type', String),
        ],
        ManufacturerOptionDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({ example: 'Manufacturer Name' }),
          __metadata('design:type', String),
        ],
        ManufacturerOptionDto.prototype,
        'manufacturerName',
        void 0,
      );
      class GetManufacturerListResDto {}
      exports.GetManufacturerListResDto = GetManufacturerListResDto;
      __decorate(
        [
          (0, class_transformer_1.Expose)(),
          (0, swagger_1.ApiProperty)({
            type: [ManufacturerOptionDto],
            description: 'List of all manufacturers',
          }),
          __metadata('design:type', Array),
        ],
        GetManufacturerListResDto.prototype,
        'manufacturers',
        void 0,
      );

      /***/
    },
    /* 194 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DashboardModule = void 0;
      const common_1 = __webpack_require__(3);
      const dashboard_service_1 = __webpack_require__(195);
      const dashboard_controller_1 = __webpack_require__(197);
      let DashboardModule = class DashboardModule {};
      exports.DashboardModule = DashboardModule;
      exports.DashboardModule = DashboardModule = __decorate(
        [
          (0, common_1.Module)({
            controllers: [dashboard_controller_1.DashboardController],
            providers: [dashboard_service_1.DashboardService],
          }),
        ],
        DashboardModule,
      );

      /***/
    },
    /* 195 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DashboardService = void 0;
      const common_1 = __webpack_require__(3);
      const repository_1 = __webpack_require__(70);
      const typeorm_1 = __webpack_require__(28);
      const list_latest_subscription_req_dto_1 = __webpack_require__(196);
      let DashboardService = class DashboardService {
        constructor(
          manufacturerRepository,
          subscriptionRepository,
          dealerRepository,
        ) {
          this.manufacturerRepository = manufacturerRepository;
          this.subscriptionRepository = subscriptionRepository;
          this.dealerRepository = dealerRepository;
        }
        async getDashboardStats() {
          try {
            const now = new Date();
            const startOfToday = new Date();
            startOfToday.setHours(0, 0, 0, 0);
            const startOfWeek = new Date();
            startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
            startOfWeek.setHours(0, 0, 0, 0);
            const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
            const manufacturerStats = await this.manufacturerRepository
              .createQueryBuilder('m')
              .select('COUNT(*)', 'total')
              .addSelect(
                'SUM(CASE WHEN m.isActive = true THEN 1 ELSE 0 END)',
                'active',
              )
              .getRawOne();
            const dealerStats = await this.dealerRepository
              .createQueryBuilder('d')
              .select('COUNT(*)', 'total')
              .addSelect(
                'SUM(CASE WHEN d.isActive = true THEN 1 ELSE 0 END)',
                'active',
              )
              .getRawOne();
            const subscriptionStats = await this.subscriptionRepository
              .createQueryBuilder('s')
              .select('COUNT(*)', 'total')
              .addSelect(
                'SUM(CASE WHEN s.isActive = true THEN 1 ELSE 0 END)',
                'active',
              )
              .addSelect(
                'SUM(CASE WHEN s.createdAt BETWEEN :startOfToday AND :now THEN 1 ELSE 0 END)',
                'todayTotal',
              )
              .addSelect(
                'SUM(CASE WHEN s.isActive = true AND s.createdAt BETWEEN :startOfToday AND :now THEN 1 ELSE 0 END)',
                'todayActive',
              )
              .addSelect(
                'SUM(CASE WHEN s.createdAt BETWEEN :startOfWeek AND :now THEN 1 ELSE 0 END)',
                'weekTotal',
              )
              .addSelect(
                'SUM(CASE WHEN s.isActive = true AND s.createdAt BETWEEN :startOfWeek AND :now THEN 1 ELSE 0 END)',
                'weekActive',
              )
              .addSelect(
                'SUM(CASE WHEN s.createdAt BETWEEN :startOfMonth AND :now THEN 1 ELSE 0 END)',
                'monthTotal',
              )
              .addSelect(
                'SUM(CASE WHEN s.isActive = true AND s.createdAt BETWEEN :startOfMonth AND :now THEN 1 ELSE 0 END)',
                'monthActive',
              )
              .setParameters({
                startOfToday,
                startOfWeek,
                startOfMonth,
                now,
              })
              .getRawOne();
            return {
              manufacturers: {
                total: Number(manufacturerStats.total),
                active: Number(manufacturerStats.active),
                inactive:
                  Number(manufacturerStats.total) -
                  Number(manufacturerStats.active),
              },
              dealers: {
                total: Number(dealerStats.total),
                active: Number(dealerStats.active),
                inactive:
                  Number(dealerStats.total) - Number(dealerStats.active),
              },
              subscriptions: {
                overall: {
                  total: Number(subscriptionStats.total),
                  active: Number(subscriptionStats.active),
                  inactive:
                    Number(subscriptionStats.total) -
                    Number(subscriptionStats.active),
                },
                today: {
                  total: Number(subscriptionStats.todayTotal),
                  active: Number(subscriptionStats.todayActive),
                  inactive:
                    Number(subscriptionStats.todayTotal) -
                    Number(subscriptionStats.todayActive),
                },
                thisWeek: {
                  total: Number(subscriptionStats.weekTotal),
                  active: Number(subscriptionStats.weekActive),
                  inactive:
                    Number(subscriptionStats.weekTotal) -
                    Number(subscriptionStats.weekActive),
                },
                thisMonth: {
                  total: Number(subscriptionStats.monthTotal),
                  active: Number(subscriptionStats.monthActive),
                  inactive:
                    Number(subscriptionStats.monthTotal) -
                    Number(subscriptionStats.monthActive),
                },
              },
            };
          } catch (error) {
            console.log('Dashboard stats error:', error);
            throw error;
          }
        }
        async getLatestSubscriptions(query) {
          try {
            const {
              filter = list_latest_subscription_req_dto_1.SubscriptionDateFilter
                .LAST_7_DAYS,
              startDate,
              endDate,
            } = query;
            const now = new Date();
            let start;
            let end = now;
            switch (filter) {
              case list_latest_subscription_req_dto_1.SubscriptionDateFilter
                .LAST_7_DAYS:
                start = new Date();
                start.setDate(start.getDate() - 7);
                start.setHours(0, 0, 0, 0);
                break;
              case list_latest_subscription_req_dto_1.SubscriptionDateFilter
                .LAST_30_DAYS:
                start = new Date();
                start.setDate(start.getDate() - 30);
                start.setHours(0, 0, 0, 0);
                break;
              case list_latest_subscription_req_dto_1.SubscriptionDateFilter
                .THIS_MONTH:
                start = new Date(now.getFullYear(), now.getMonth(), 1);
                start.setHours(0, 0, 0, 0);
                break;
              case list_latest_subscription_req_dto_1.SubscriptionDateFilter
                .LAST_MONTH:
                start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
                start.setHours(0, 0, 0, 0);
                end = new Date(now.getFullYear(), now.getMonth(), 0);
                end.setHours(23, 59, 59, 999);
                break;
              case list_latest_subscription_req_dto_1.SubscriptionDateFilter
                .CUSTOM:
                if (!startDate || !endDate) {
                  throw new common_1.BadRequestException(
                    'startDate and endDate are required for custom filter',
                  );
                }
                start = new Date(startDate);
                start.setHours(0, 0, 0, 0);
                end = new Date(endDate);
                end.setHours(23, 59, 59, 999);
                break;
              default:
                start = new Date();
                start.setDate(start.getDate() - 7);
                start.setHours(0, 0, 0, 0);
            }
            const data = await this.subscriptionRepository.find({
              relations: { manufacturer: true },
              where: {
                createdAt: (0, typeorm_1.Between)(start, end),
              },
              order: {
                createdAt: 'DESC',
              },
            });
            return data.map((sub) => ({
              subscriptionCode: sub.subscriptionCode,
              manufacturerCode: sub.manufacturerCode,
              manufacturerName: sub.manufacturer?.manufacturerName,
              invoiceDate: sub.invoiceDate,
              invoiceNumber: sub.invoiceNumber,
              allowedDealersNumber: sub.allowedDealersNumber,
              startDate: sub.startDate,
              endDate: sub.endDate,
              isActive: sub.isActive,
              createdBy: sub.createdBy,
              isVerified: sub.isVerified,
              createdAt: sub.createdAt,
            }));
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async getExpiringSubscriptions() {
          try {
            const now = new Date();
            const next7Days = new Date();
            next7Days.setDate(now.getDate() + 7);
            next7Days.setHours(23, 59, 59, 999);
            const data = await this.subscriptionRepository.find({
              relations: { manufacturer: true },
              where: {
                endDate: (0, typeorm_1.Between)(now, next7Days),
              },
              order: {
                endDate: 'ASC',
              },
            });
            return data.map((sub) => ({
              subscriptionCode: sub.subscriptionCode,
              manufacturerCode: sub.manufacturerCode,
              manufacturerName: sub.manufacturer?.manufacturerName,
              createdBy: sub.createdBy,
              invoiceDate: sub.invoiceDate,
              invoiceNumber: sub.invoiceNumber,
              allowedDealersNumber: sub.allowedDealersNumber,
              startDate: sub.startDate,
              endDate: sub.endDate,
              isActive: sub.isActive,
              isVerified: sub.isVerified,
            }));
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async verifySubscription(subsCode) {
          try {
            const subscription = await this.subscriptionRepository.findOne({
              where: { subscriptionCode: subsCode },
            });
            if (!subscription) {
              throw new common_1.NotFoundException('Subscription not found');
            }
            subscription.isVerified = !subscription.isVerified;
            await this.subscriptionRepository.save(subscription);
            return;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async sendWhatsapp(subsCode) {
          try {
            const subscription = await this.subscriptionRepository.findOne({
              where: { subscriptionCode: subsCode },
            });
            console.log(
              'Preparing to send WhatsApp Message for subscription:',
              subscription,
            );
            return;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
        async sendMail(subsCode) {
          try {
            const subscription = await this.subscriptionRepository.findOne({
              where: { subscriptionCode: subsCode },
            });
            console.log(
              'Preparing to send email for subscription:',
              subscription,
            );
            return;
          } catch (error) {
            console.log(error);
            throw error;
          }
        }
      };
      exports.DashboardService = DashboardService;
      exports.DashboardService = DashboardService = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof repository_1.ManufacturerRepository !== 'undefined' &&
              repository_1.ManufacturerRepository) === 'function'
              ? _a
              : Object,
            typeof (_b =
              typeof repository_1.SubscriptionRepository !== 'undefined' &&
              repository_1.SubscriptionRepository) === 'function'
              ? _b
              : Object,
            typeof (_c =
              typeof repository_1.DealerRepository !== 'undefined' &&
              repository_1.DealerRepository) === 'function'
              ? _c
              : Object,
          ]),
        ],
        DashboardService,
      );

      /***/
    },
    /* 196 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ListLatestSubscriptionReqDto = exports.SubscriptionDateFilter =
        void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      var SubscriptionDateFilter;
      (function (SubscriptionDateFilter) {
        SubscriptionDateFilter['LAST_7_DAYS'] = 'last_7_days';
        SubscriptionDateFilter['LAST_30_DAYS'] = 'last_30_days';
        SubscriptionDateFilter['THIS_MONTH'] = 'this_month';
        SubscriptionDateFilter['LAST_MONTH'] = 'last_month';
        SubscriptionDateFilter['CUSTOM'] = 'custom';
      })(
        SubscriptionDateFilter ||
          (exports.SubscriptionDateFilter = SubscriptionDateFilter = {}),
      );
      class ListLatestSubscriptionReqDto {}
      exports.ListLatestSubscriptionReqDto = ListLatestSubscriptionReqDto;
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({
            enum: SubscriptionDateFilter,
            default: SubscriptionDateFilter.LAST_7_DAYS,
          }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsEnum)(SubscriptionDateFilter),
          __metadata('design:type', String),
        ],
        ListLatestSubscriptionReqDto.prototype,
        'filter',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({ example: '2026-01-01' }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsDateString)(),
          __metadata('design:type', String),
        ],
        ListLatestSubscriptionReqDto.prototype,
        'startDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiPropertyOptional)({ example: '2026-01-07' }),
          (0, class_validator_1.IsOptional)(),
          (0, class_validator_1.IsDateString)(),
          __metadata('design:type', String),
        ],
        ListLatestSubscriptionReqDto.prototype,
        'endDate',
        void 0,
      );

      /***/
    },
    /* 197 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var __param =
        (this && this.__param) ||
        function (paramIndex, decorator) {
          return function (target, key) {
            decorator(target, key, paramIndex);
          };
        };
      var _a, _b, _c, _d;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.DashboardController = void 0;
      const common_1 = __webpack_require__(3);
      const dashboard_service_1 = __webpack_require__(195);
      const response_interceptor_1 = __webpack_require__(116);
      const swagger_1 = __webpack_require__(112);
      const auth_1 = __webpack_require__(118);
      const get_dashboard_stats_res_dto_1 = __webpack_require__(198);
      const list_latest_subscription_req_dto_1 = __webpack_require__(196);
      const send_whatsapp_req_dto_1 = __webpack_require__(199);
      const send_mail_req_dto_1 = __webpack_require__(200);
      const get_latest_subscription_res_dto_1 = __webpack_require__(201);
      const expiring_subscription_res_dto_1 = __webpack_require__(202);
      const dto_1 = __webpack_require__(155);
      let DashboardController = class DashboardController {
        constructor(dashboardService) {
          this.dashboardService = dashboardService;
        }
        async getStats() {
          return await this.dashboardService.getDashboardStats();
        }
        async getLatestSubscriptions(query) {
          return await this.dashboardService.getLatestSubscriptions(query);
        }
        async getExpiringSubscriptions() {
          return await this.dashboardService.getExpiringSubscriptions();
        }
        async verifySubscription(subsCode) {
          return await this.dashboardService.verifySubscription(subsCode);
        }
        async sendWhatsapp(body) {
          return await this.dashboardService.sendWhatsapp(body.subsCode);
        }
        async sendMail(body) {
          return await this.dashboardService.sendMail(body.subsCode);
        }
      };
      exports.DashboardController = DashboardController;
      __decorate(
        [
          (0, common_1.Get)('stats'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Get dashboard statistics',
          }),
          (0, swagger_1.ApiOkResponse)({
            type: get_dashboard_stats_res_dto_1.GetDashboardStatsResDto,
          }),
          (0, response_interceptor_1.Response)(
            get_dashboard_stats_res_dto_1.GetDashboardStatsResDto,
            'Dashboard Stats fetched successfully',
          ),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', Promise),
        ],
        DashboardController.prototype,
        'getStats',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)('latest-subscriptions'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Get latest subscriptions using date filters',
          }),
          (0, swagger_1.ApiOkResponse)({
            description: 'Latest subscriptions list',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Latest subscriptions fetched successfully',
          }),
          (0, response_interceptor_1.Response)(
            get_latest_subscription_res_dto_1.LatestSubscriptionResDto,
            'Latest subscriptions fetched successfully',
          ),
          __param(0, (0, common_1.Query)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_b =
              typeof list_latest_subscription_req_dto_1.ListLatestSubscriptionReqDto !==
                'undefined' &&
              list_latest_subscription_req_dto_1.ListLatestSubscriptionReqDto) ===
            'function'
              ? _b
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        DashboardController.prototype,
        'getLatestSubscriptions',
        null,
      );
      __decorate(
        [
          (0, common_1.Get)('expiring-subscriptions'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Get subscriptions expiring in the next 7 days',
          }),
          (0, swagger_1.ApiOkResponse)({
            description: 'List of subscriptions expiring soon',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Expiring subscriptions fetched successfully',
          }),
          (0, response_interceptor_1.Response)(
            expiring_subscription_res_dto_1.ExpiringSubscriptionResDto,
            'Expiring subscriptions fetched successfully',
          ),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', []),
          __metadata('design:returntype', Promise),
        ],
        DashboardController.prototype,
        'getExpiringSubscriptions',
        null,
      );
      __decorate(
        [
          (0, common_1.Patch)('subscriptions/:subsCode/verify'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Verify subscription using subscription code',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Subscription verified successfully',
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'Subscription verified successfully',
          ),
          __param(0, (0, common_1.Param)('subsCode')),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [String]),
          __metadata('design:returntype', Promise),
        ],
        DashboardController.prototype,
        'verifySubscription',
        null,
      );
      __decorate(
        [
          (0, common_1.Post)('subscriptions/send-whatsapp'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Send WhatsApp message for given subscription codes',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'WhatsApp message trigger acknowledged',
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'WhatsApp message trigger acknowledged',
          ),
          __param(0, (0, common_1.Body)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_c =
              typeof send_whatsapp_req_dto_1.SendWhatsappReqDto !==
                'undefined' && send_whatsapp_req_dto_1.SendWhatsappReqDto) ===
            'function'
              ? _c
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        DashboardController.prototype,
        'sendWhatsapp',
        null,
      );
      __decorate(
        [
          (0, common_1.Post)('subscriptions/send-mail'),
          (0, common_1.HttpCode)(common_1.HttpStatus.OK),
          (0, swagger_1.ApiOperation)({
            summary: 'Send Mail for given subscription codes',
          }),
          (0, swagger_1.ApiResponse)({
            status: 200,
            description: 'Mail trigger acknowledged',
          }),
          (0, response_interceptor_1.Response)(
            dto_1.EmptyResDto,
            'Mail trigger acknowledged',
          ),
          __param(0, (0, common_1.Body)()),
          __metadata('design:type', Function),
          __metadata('design:paramtypes', [
            typeof (_d =
              typeof send_mail_req_dto_1.SendEmailReqDto !== 'undefined' &&
              send_mail_req_dto_1.SendEmailReqDto) === 'function'
              ? _d
              : Object,
          ]),
          __metadata('design:returntype', Promise),
        ],
        DashboardController.prototype,
        'sendMail',
        null,
      );
      exports.DashboardController = DashboardController = __decorate(
        [
          (0, swagger_1.ApiTags)('Dashboard'),
          (0, swagger_1.ApiBearerAuth)(),
          (0, common_1.UseGuards)(auth_1.JwtGuard),
          (0, common_1.Controller)('dashboard'),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof dashboard_service_1.DashboardService !== 'undefined' &&
              dashboard_service_1.DashboardService) === 'function'
              ? _a
              : Object,
          ]),
        ],
        DashboardController,
      );

      /***/
    },
    /* 198 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.GetDashboardStatsResDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      class StatusCountDto {}
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ example: 100 }),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Number),
        ],
        StatusCountDto.prototype,
        'total',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ example: 80 }),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Number),
        ],
        StatusCountDto.prototype,
        'active',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ example: 20 }),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Number),
        ],
        StatusCountDto.prototype,
        'inactive',
        void 0,
      );
      class SubscriptionStatsDto {}
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ type: StatusCountDto }),
          (0, class_transformer_1.Expose)(),
          (0, class_transformer_1.Type)(() => StatusCountDto),
          __metadata('design:type', StatusCountDto),
        ],
        SubscriptionStatsDto.prototype,
        'overall',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ type: StatusCountDto }),
          (0, class_transformer_1.Expose)(),
          (0, class_transformer_1.Type)(() => StatusCountDto),
          __metadata('design:type', StatusCountDto),
        ],
        SubscriptionStatsDto.prototype,
        'today',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ type: StatusCountDto }),
          (0, class_transformer_1.Expose)(),
          (0, class_transformer_1.Type)(() => StatusCountDto),
          __metadata('design:type', StatusCountDto),
        ],
        SubscriptionStatsDto.prototype,
        'thisWeek',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ type: StatusCountDto }),
          (0, class_transformer_1.Expose)(),
          (0, class_transformer_1.Type)(() => StatusCountDto),
          __metadata('design:type', StatusCountDto),
        ],
        SubscriptionStatsDto.prototype,
        'thisMonth',
        void 0,
      );
      class GetDashboardStatsResDto {}
      exports.GetDashboardStatsResDto = GetDashboardStatsResDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ type: StatusCountDto }),
          (0, class_transformer_1.Expose)(),
          (0, class_transformer_1.Type)(() => StatusCountDto),
          __metadata('design:type', StatusCountDto),
        ],
        GetDashboardStatsResDto.prototype,
        'manufacturers',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ type: StatusCountDto }),
          (0, class_transformer_1.Expose)(),
          (0, class_transformer_1.Type)(() => StatusCountDto),
          __metadata('design:type', StatusCountDto),
        ],
        GetDashboardStatsResDto.prototype,
        'dealers',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)({ type: SubscriptionStatsDto }),
          (0, class_transformer_1.Expose)(),
          (0, class_transformer_1.Type)(() => SubscriptionStatsDto),
          __metadata('design:type', SubscriptionStatsDto),
        ],
        GetDashboardStatsResDto.prototype,
        'subscriptions',
        void 0,
      );

      /***/
    },
    /* 199 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SendWhatsappReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      class SendWhatsappReqDto {}
      exports.SendWhatsappReqDto = SendWhatsappReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            example: '0001',
            description: 'pass subscription code',
          }),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        SendWhatsappReqDto.prototype,
        'subsCode',
        void 0,
      );

      /***/
    },
    /* 200 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.SendEmailReqDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_validator_1 = __webpack_require__(138);
      class SendEmailReqDto {}
      exports.SendEmailReqDto = SendEmailReqDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)({
            example: '0001',
            description: 'Pass subscription codes',
          }),
          (0, class_validator_1.IsString)(),
          __metadata('design:type', String),
        ],
        SendEmailReqDto.prototype,
        'subsCode',
        void 0,
      );

      /***/
    },
    /* 201 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c, _d;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.LatestSubscriptionResDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      class LatestSubscriptionResDto {}
      exports.LatestSubscriptionResDto = LatestSubscriptionResDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', String),
        ],
        LatestSubscriptionResDto.prototype,
        'subscriptionCode',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', String),
        ],
        LatestSubscriptionResDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', String),
        ],
        LatestSubscriptionResDto.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', String),
        ],
        LatestSubscriptionResDto.prototype,
        'manufacturerName',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Number),
        ],
        LatestSubscriptionResDto.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_a = typeof Date !== 'undefined' && Date) === 'function'
              ? _a
              : Object,
          ),
        ],
        LatestSubscriptionResDto.prototype,
        'invoiceDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', String),
        ],
        LatestSubscriptionResDto.prototype,
        'invoiceNumber',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Number),
        ],
        LatestSubscriptionResDto.prototype,
        'allowedDealersNumber',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        LatestSubscriptionResDto.prototype,
        'startDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        LatestSubscriptionResDto.prototype,
        'endDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Boolean),
        ],
        LatestSubscriptionResDto.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Boolean),
        ],
        LatestSubscriptionResDto.prototype,
        'isVerified',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_d = typeof Date !== 'undefined' && Date) === 'function'
              ? _d
              : Object,
          ),
        ],
        LatestSubscriptionResDto.prototype,
        'createdAt',
        void 0,
      );

      /***/
    },
    /* 202 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a, _b, _c;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ExpiringSubscriptionResDto = void 0;
      const swagger_1 = __webpack_require__(112);
      const class_transformer_1 = __webpack_require__(115);
      class ExpiringSubscriptionResDto {}
      exports.ExpiringSubscriptionResDto = ExpiringSubscriptionResDto;
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', String),
        ],
        ExpiringSubscriptionResDto.prototype,
        'subscriptionCode',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', String),
        ],
        ExpiringSubscriptionResDto.prototype,
        'manufacturerName',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', String),
        ],
        ExpiringSubscriptionResDto.prototype,
        'createdBy',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_a = typeof Date !== 'undefined' && Date) === 'function'
              ? _a
              : Object,
          ),
        ],
        ExpiringSubscriptionResDto.prototype,
        'invoiceDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', String),
        ],
        ExpiringSubscriptionResDto.prototype,
        'invoiceNumber',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', String),
        ],
        ExpiringSubscriptionResDto.prototype,
        'manufacturerCode',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', String),
        ],
        ExpiringSubscriptionResDto.prototype,
        'dealerCode',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Number),
        ],
        ExpiringSubscriptionResDto.prototype,
        'allowedDealersNumber',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_b = typeof Date !== 'undefined' && Date) === 'function'
              ? _b
              : Object,
          ),
        ],
        ExpiringSubscriptionResDto.prototype,
        'endDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata(
            'design:type',
            typeof (_c = typeof Date !== 'undefined' && Date) === 'function'
              ? _c
              : Object,
          ),
        ],
        ExpiringSubscriptionResDto.prototype,
        'startDate',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Boolean),
        ],
        ExpiringSubscriptionResDto.prototype,
        'isActive',
        void 0,
      );
      __decorate(
        [
          (0, swagger_1.ApiProperty)(),
          (0, class_transformer_1.Expose)(),
          __metadata('design:type', Boolean),
        ],
        ExpiringSubscriptionResDto.prototype,
        'isVerified',
        void 0,
      );

      /***/
    },
    /* 203 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.WhatsAppModule = void 0;
      const common_1 = __webpack_require__(3);
      const whatsapp_service_1 = __webpack_require__(181);
      let WhatsAppModule = class WhatsAppModule {};
      exports.WhatsAppModule = WhatsAppModule;
      exports.WhatsAppModule = WhatsAppModule = __decorate(
        [
          (0, common_1.Global)(),
          (0, common_1.Module)({
            providers: [whatsapp_service_1.WhatsAppService],
            exports: [whatsapp_service_1.WhatsAppService],
          }),
        ],
        WhatsAppModule,
      );

      /***/
    },
    /* 204 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __importDefault =
        (this && this.__importDefault) ||
        function (mod) {
          return mod && mod.__esModule ? mod : { default: mod };
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.getTokenFromHeader =
        exports.exceptionFilterPipe =
        exports.validationPipe =
        exports.cors =
        exports.helmet =
        exports.swagger =
          void 0;
      const swagger_1 = __webpack_require__(112);
      const enum_1 = __webpack_require__(7);
      const express_basic_auth_1 = __importDefault(__webpack_require__(205));
      const http_exception_filter_1 = __webpack_require__(206);
      const common_1 = __webpack_require__(3);
      const validation_exception_1 = __webpack_require__(207);
      const swagger = (builder) => {
        if (
          builder.mode == enum_1.EnvironmentEnum.Producation &&
          builder.credentials
        ) {
          builder.app.use(
            [`/${builder.path}`],
            (0, express_basic_auth_1.default)({
              challenge: true,
              users: builder.credentials,
            }),
          );
        }
        const swaggerDocumentBuilder = new swagger_1.DocumentBuilder()
          .setTitle(builder.title)
          .setDescription(builder.description)
          .setVersion(builder.version)
          .addBearerAuth();
        builder.servers.forEach((server) => {
          swaggerDocumentBuilder.addServer(server.url, server.description);
        });
        const document = swagger_1.SwaggerModule.createDocument(
          builder.app,
          swaggerDocumentBuilder.build(),
          {},
        );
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
        app.useGlobalPipes(
          new common_1.ValidationPipe({
            whitelist: true,
            stopAtFirstError: true,
            forbidNonWhitelisted: true,
            exceptionFactory: (errors) =>
              new validation_exception_1.ValidationException(errors),
          }),
        );
      };
      exports.exceptionFilterPipe = exceptionFilterPipe;
      const getTokenFromHeader = (request) => {
        return (
          request.headers?.authorization?.replace('Bearer ', '')?.trim() ?? ''
        );
      };
      exports.getTokenFromHeader = getTokenFromHeader;

      /***/
    },
    /* 205 */
    /***/ (module) => {
      module.exports = require('express-basic-auth');

      /***/
    },
    /* 206 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.HttpExceptionFilter = void 0;
      const common_1 = __webpack_require__(3);
      const typeorm_1 = __webpack_require__(28);
      const validation_exception_1 = __webpack_require__(207);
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
            const result =
              errors.length > 0
                ? getFirstError(errors[0])
                : { message: 'Validation failed', path: null };
            const message = result.path
              ? `${result.path}: ${result.message}`
              : result.message || 'Validation failed';
            return response
              .status(common_1.HttpStatus.UNPROCESSABLE_ENTITY)
              .json({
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
            const message =
              typeof exceptionResponse === 'string'
                ? exceptionResponse
                : exceptionResponse.message || 'An error occurred';
            return response.status(status).json({
              isError: true,
              code: status,
              message,
              data: {},
            });
          }
          return response
            .status(common_1.HttpStatus.INTERNAL_SERVER_ERROR)
            .json({
              isError: true,
              code: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
              message: exception.message || 'Internal server error',
              data: {},
            });
        }
      };
      exports.HttpExceptionFilter = HttpExceptionFilter;
      exports.HttpExceptionFilter = HttpExceptionFilter = __decorate(
        [
          (0, common_1.Catch)(
            common_1.HttpException,
            typeorm_1.EntityNotFoundError,
          ),
        ],
        HttpExceptionFilter,
      );

      /***/
    },
    /* 207 */
    /***/ (__unused_webpack_module, exports, __webpack_require__) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ValidationException = void 0;
      const common_1 = __webpack_require__(3);
      class ValidationException extends common_1.HttpException {
        constructor(message) {
          super(message, 422);
        }
      }
      exports.ValidationException = ValidationException;

      /***/
    },
    /* 208 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __decorate =
        (this && this.__decorate) ||
        function (decorators, target, key, desc) {
          var c = arguments.length,
            r =
              c < 3
                ? target
                : desc === null
                  ? (desc = Object.getOwnPropertyDescriptor(target, key))
                  : desc,
            d;
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.decorate === 'function'
          )
            r = Reflect.decorate(decorators, target, key, desc);
          else
            for (var i = decorators.length - 1; i >= 0; i--)
              if ((d = decorators[i]))
                r =
                  (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) ||
                  r;
          return (c > 3 && r && Object.defineProperty(target, key, r), r);
        };
      var __metadata =
        (this && this.__metadata) ||
        function (k, v) {
          if (
            typeof Reflect === 'object' &&
            typeof Reflect.metadata === 'function'
          )
            return Reflect.metadata(k, v);
        };
      var _a;
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.LoggingInterceptor = void 0;
      const common_1 = __webpack_require__(3);
      const rxjs_1 = __webpack_require__(117);
      const operators_1 = __webpack_require__(209);
      const fileLogger_1 = __webpack_require__(106);
      const validation_exception_1 = __webpack_require__(207);
      const utils_1 = __webpack_require__(210);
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
          return next.handle().pipe(
            (0, operators_1.tap)((response) => {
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
            }),
            (0, rxjs_1.catchError)((error) => {
              const responseTime = `${Date.now() - now}ms`;
              let errorMessage = error.message;
              let validationErrors = [];
              if (error instanceof validation_exception_1.ValidationException) {
                const response = error.getResponse();
                if (Array.isArray(response)) {
                  validationErrors = this.formatter.formatToStrings(response);
                  errorMessage =
                    validationErrors.join('; ') || 'Validation failed';
                }
              }
              const errorLog = `
        --- Error Response ---
        Timestamp: ${new Date().toISOString()}
        Method: ${method}
        URL: ${url}
        Response Time: ${responseTime}
        Error: ${JSON.stringify(
          {
            status: error.status || 500,
            message: errorMessage,
            validationErrors:
              validationErrors.length > 0 ? validationErrors : undefined,
            stack: error.stack,
          },
          null,
          2,
        )}
        --------------------------
        `;
              this.logger.error(errorLog, 'LoggingInterceptor');
              return (0, rxjs_1.throwError)(() => error);
            }),
          );
        }
      };
      exports.LoggingInterceptor = LoggingInterceptor;
      exports.LoggingInterceptor = LoggingInterceptor = __decorate(
        [
          (0, common_1.Injectable)(),
          __metadata('design:paramtypes', [
            typeof (_a =
              typeof fileLogger_1.FileLogger !== 'undefined' &&
              fileLogger_1.FileLogger) === 'function'
              ? _a
              : Object,
          ]),
        ],
        LoggingInterceptor,
      );

      /***/
    },
    /* 209 */
    /***/ (module) => {
      module.exports = require('rxjs/operators');

      /***/
    },
    /* 210 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(211), exports);
      __exportStar(__webpack_require__(214), exports);

      /***/
    },
    /* 211 */
    /***/ (__unused_webpack_module, exports, __webpack_require__) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.ValidationErrorFormatter = void 0;
      const constants_1 = __webpack_require__(212);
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
            if (
              value[field] &&
              ['string', 'number'].includes(typeof value[field])
            ) {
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
                      const identifier = this.detectIdentifier(
                        childError.value,
                      );
                      const nestedErrors = this.formatArrayItemToObjects(
                        childError.children,
                        index,
                        identifier,
                      );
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
              } else {
                const nestedErrors = this.formatToObjects(
                  error.children,
                  propertyPath,
                );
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
              const nestedErrors = this.formatArrayItemToObjects(
                error.children,
                index,
                identifier,
              );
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
                      const identifier = this.detectIdentifier(
                        childError.value,
                      );
                      const nestedMessages = this.formatArrayItemToStrings(
                        childError.children,
                        index,
                        identifier,
                      );
                      messages.push(...nestedMessages);
                    }
                    if (childError.constraints) {
                      const constraintMessages = Object.values(
                        childError.constraints,
                      );
                      for (const msg of constraintMessages) {
                        messages.push(`data[${index}]: ${msg}`);
                      }
                    }
                  }
                }
              } else {
                const nestedMessages = this.formatToStrings(
                  error.children,
                  propertyPath,
                );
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
                messages.push(
                  `${prefix} data[${index}].${error.property}: ${msg}`,
                );
              }
            }
            if (error.children && error.children.length > 0) {
              const nestedMessages = this.formatArrayItemToStrings(
                error.children,
                index,
                identifier,
              );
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
            } else if (err.index !== undefined) {
              return `[data index: ${err.index}] ${err.field}: ${err.message}`;
            }
            return `${err.field}: ${err.message}`;
          });
          return errorMessages.join('; ');
        }
      }
      exports.ValidationErrorFormatter = ValidationErrorFormatter;

      /***/
    },
    /* 212 */
    /***/ function (__unused_webpack_module, exports, __webpack_require__) {
      var __createBinding =
        (this && this.__createBinding) ||
        (Object.create
          ? function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              var desc = Object.getOwnPropertyDescriptor(m, k);
              if (
                !desc ||
                ('get' in desc
                  ? !m.__esModule
                  : desc.writable || desc.configurable)
              ) {
                desc = {
                  enumerable: true,
                  get: function () {
                    return m[k];
                  },
                };
              }
              Object.defineProperty(o, k2, desc);
            }
          : function (o, m, k, k2) {
              if (k2 === undefined) k2 = k;
              o[k2] = m[k];
            });
      var __exportStar =
        (this && this.__exportStar) ||
        function (m, exports) {
          for (var p in m)
            if (
              p !== 'default' &&
              !Object.prototype.hasOwnProperty.call(exports, p)
            )
              __createBinding(exports, m, p);
        };
      Object.defineProperty(exports, '__esModule', { value: true });
      __exportStar(__webpack_require__(213), exports);

      /***/
    },
    /* 213 */
    /***/ (__unused_webpack_module, exports) => {
      Object.defineProperty(exports, '__esModule', { value: true });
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

      /***/
    },
    /* 214 */
    /***/ (__unused_webpack_module, exports, __webpack_require__) => {
      Object.defineProperty(exports, '__esModule', { value: true });
      exports.getSyncDtoFieldNames = getSyncDtoFieldNames;
      exports.buildColumnToFieldMapFromSyncDto =
        buildColumnToFieldMapFromSyncDto;
      exports.getSyncErrorMessage = getSyncErrorMessage;
      exports.parseBulkUpsertError = parseBulkUpsertError;
      exports.buildSyncErrorResponse = buildSyncErrorResponse;
      const class_validator_1 = __webpack_require__(138);
      const typeorm_1 = __webpack_require__(28);
      const validation_error_util_1 = __webpack_require__(211);
      function getSyncDtoFieldNames(itemDataDtoClass) {
        const metadatas = (0,
        class_validator_1.getMetadataStorage)().getTargetValidationMetadatas(
          itemDataDtoClass,
          '',
          false,
          false,
        );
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
          return (
            driverError?.sqlMessage ||
            error.message ||
            'Database operation failed'
          );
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
        const index =
          mysqlRow !== undefined && mysqlRow > 0 ? mysqlRow - 1 : undefined;
        const columnToFieldMap =
          options.columnToFieldMap ??
          (options.itemDataDtoClass
            ? buildColumnToFieldMapFromSyncDto(
                options.itemDataDtoClass,
                options,
              )
            : undefined);
        const apiField =
          columnMatch?.[1] && columnToFieldMap?.[columnMatch[1]]
            ? columnToFieldMap[columnMatch[1]]
            : columnMatch?.[1];
        const field =
          index !== undefined && apiField
            ? `data[${index}].${apiField}`
            : index !== undefined
              ? `data[${index}]`
              : 'sync';
        const identifier =
          index !== undefined && options.getIdentifier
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
        const formatter = new validation_error_util_1.ValidationErrorFormatter(
          identifierField ? { identifierField } : {},
        );
        return {
          status: 0,
          data: '',
          error: formatter.buildErrorMessage(errors),
          errors,
        };
      }

      /***/
    },
    /******/
  ];
  /************************************************************************/
  /******/ // The module cache
  /******/ var __webpack_module_cache__ = {};
  /******/
  /******/ // The require function
  /******/ function __webpack_require__(moduleId) {
    /******/ // Check if module is in cache
    /******/ var cachedModule = __webpack_module_cache__[moduleId];
    /******/ if (cachedModule !== undefined) {
      /******/ return cachedModule.exports;
      /******/
    }
    /******/ // Create a new module (and put it into the cache)
    /******/ var module = (__webpack_module_cache__[moduleId] = {
      /******/ // no module.id needed
      /******/ // no module.loaded needed
      /******/ exports: {},
      /******/
    });
    /******/
    /******/ // Execute the module function
    /******/ __webpack_modules__[moduleId].call(
      module.exports,
      module,
      module.exports,
      __webpack_require__,
    );
    /******/
    /******/ // Return the exports of the module
    /******/ return module.exports;
    /******/
  }
  /******/
  /************************************************************************/
  var __webpack_exports__ = {};
  // This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
  (() => {
    var exports = __webpack_exports__;

    Object.defineProperty(exports, '__esModule', { value: true });
    const core_1 = __webpack_require__(1);
    const admin_module_1 = __webpack_require__(2);
    const config_1 = __webpack_require__(5);
    const common_1 = __webpack_require__(3);
    const fileLogger_1 = __webpack_require__(106);
    const utility_1 = __webpack_require__(204);
    const loggingInterceptor_1 = __webpack_require__(208);
    async function bootstrap() {
      const app = await core_1.NestFactory.create(admin_module_1.AdminModule);
      const config = app.get(config_1.ConfigService);
      const appName = config.get('name');
      const logger = app.get(fileLogger_1.FileLogger);
      (0, utility_1.cors)(app);
      (0, utility_1.helmet)(app);
      (0, utility_1.validationPipe)(app);
      (0, utility_1.exceptionFilterPipe)(app);
      app.useGlobalInterceptors(
        new loggingInterceptor_1.LoggingInterceptor(logger),
      );
      (0, utility_1.swagger)({
        app,
        title: `${appName} Admin Apis`,
        description: `this swagger will contain all the Admin ${config.get('name')} apis`,
        version: '0.1',
        path: 'docs',
        mode: config.getOrThrow('mode'),
        servers: Object.values(config.getOrThrow('apps.admin.swagger.servers')),
        credentials: {
          [config.getOrThrow('apps.admin.swagger.username')]: config.getOrThrow(
            'apps.admin.swagger.password',
          ),
        },
      });
      await app.listen(config.get('apps.admin.port'), () => {
        console.log(
          `${appName} Admin server is running on port ${config.get('apps.admin.port')}`,
        );
      });
      return app;
    }
    bootstrap()
      .then(async (app) => {
        const logger = new common_1.Logger('Main');
        const config = app.get(config_1.ConfigService);
        logger.log(
          `${config.get('name')} Admin Apis running on ` + (await app.getUrl()),
          'Main.ts',
        );
      })
      .catch((error) => {
        console.error(error);
        process.exit(1);
      });
  })();

  /******/
})();
