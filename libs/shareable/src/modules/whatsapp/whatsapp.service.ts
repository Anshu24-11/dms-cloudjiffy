import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { Logger } from '@shareable/logger';
import {
  WhatsAppComponentType,
  WhatsAppParameterType,
  WhatsAppTemplateName,
} from '@shareable/enum';
import {
  SendWhatsAppTemplateOptions,
  WhatsAppApiPayload,
  WhatsAppApiResponse,
  WhatsAppComponent,
  SubscriptionActivatedParams,
  DealerRequestApprovedParams,
  DealerRequestRejectedParams,
  PriceListUploadParams,
  DmsNewDocumentsUploadedParams,
  DmsComplaintCreatedParams,
  DMSSubscriptionAllottedDealerParams,
  DmsComplaintStatusUpdatedParams,
  DeliveryOrderCreatedParams,
  DmsComplaintActionUpdatedParams,
} from '@shareable/interface';

@Injectable()
export class WhatsAppService implements OnModuleInit {
  private readonly apiUrl: string;
  private readonly accessToken: string;

  constructor(private readonly configService: ConfigService) {
    const phoneNumberId = this.configService.get<string>(
      'whatsapp.phoneNumberId',
    );
    const apiVersion = this.configService.get<string>('whatsapp.apiVersion');
    this.apiUrl = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;
    this.accessToken = this.configService.get<string>(
      'whatsapp.accessToken',
    ) as string;
  }

  onModuleInit(): void {
    const phoneNumberId = this.configService.get<string>(
      'whatsapp.phoneNumberId',
    );
    const accessToken = this.configService.get<string>('whatsapp.accessToken');

    if (!phoneNumberId) {
      Logger.warn(
        'WHATSAPP_PHONE_NUMBER_ID is not configured. WhatsApp messages will fail.',
        'WhatsAppService',
      );
    }
    if (!accessToken) {
      Logger.warn(
        'WHATSAPP_ACCESS_TOKEN is not configured. WhatsApp messages will fail.',
        'WhatsAppService',
      );
    }
  }

  /**
   * Validates an Indian mobile number. Accepts formats like:
   * 9876543210, 919876543210, +919876543210, +91-98765-43210
   * Returns the normalised 12-digit string (91XXXXXXXXXX) or `null` if invalid.
   */
  validatePhoneNumber(phone: string): string | null {
    const digits = phone.replace(/[^0-9]/g, '');

    // 10 digits starting with 6-9 → prepend 91
    if (/^[6-9]\d{9}$/.test(digits)) {
      return `91${digits}`;
    }

    // 12 digits starting with 91 + a digit 6-9
    if (/^91[6-9]\d{9}$/.test(digits)) {
      return digits;
    }

    return null;
  }

  async sendTemplate(
    options: SendWhatsAppTemplateOptions,
  ): Promise<WhatsAppApiResponse> {
    const validPhone = this.validatePhoneNumber(options.to);
    if (!validPhone) {
      const msg = `Invalid WhatsApp phone number: "${options.to}"`;
      Logger.warn(msg, 'WhatsAppService.sendTemplate');
      throw new Error(msg);
    }
    options.to = validPhone;

    const payload: WhatsAppApiPayload = {
      messaging_product: 'whatsapp',
      to: options.to,
      type: 'template',
      template: options.template,
    };

    try {
      const response = await axios.post<WhatsAppApiResponse>(
        this.apiUrl,
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${this.accessToken}`,
          },
        },
      );

      Logger.log(
        `WhatsApp template "${options.template.name}" sent to ${options.to}`,
        'WhatsAppService.sendTemplate',
      );

      return response.data;
    } catch (error) {
      if (error?.response?.data?.error?.message) {
        Logger.error(
          `WhatsApp template "${options.template.name}" sending failed: ${error?.response?.data?.error?.message}`,
          'WhatsAppService.sendTemplate',
        );
      }
      // if (error?.message) {
      //   Logger.error(error?.message, error, 'WhatsAppService.sendTemplate');
      // }
      throw error;
    }
  }

  async sendSubscriptionActivated(
    to: string,
    params: SubscriptionActivatedParams,
  ): Promise<WhatsAppApiResponse> {
    const template = this.buildTemplate(
      WhatsAppTemplateName.SUBSCRIPTION_ACTIVATED,
      [
        params.contactPerson,
        params.manufacturerName,
        params.subscriptionType.toString(),
        params.subscriptionEndDate,
      ],
    );
    return this.sendTemplate({ to, template });
  }

  async sendPriceListUploadToDealer(
    to: string,
    params: PriceListUploadParams,
  ): Promise<WhatsAppApiResponse> {
    const template = this.buildTemplate(
      WhatsAppTemplateName.DMS_PRICE_LIST_UPLOAD,
      [params.contactPerson, params.manufacturerName, params.effectiveDate],
    );
    return this.sendTemplate({ to, template });
  }

  async sendDmsNewDocumentsUploaded(
    to: string,
    params: DmsNewDocumentsUploadedParams,
  ): Promise<WhatsAppApiResponse> {
    const template = this.buildTemplate(
      WhatsAppTemplateName.DMS_NEW_DOCUMENTS_UPLOADED,
      [
        params.contactPerson,
        params.manufacturerName,
        params.documentType,
        params.uploadDate,
      ],
    );
    return this.sendTemplate({ to, template });
  }

  async sendDmsComplaintCreated(
    to: string,
    params: DmsComplaintCreatedParams,
  ): Promise<WhatsAppApiResponse> {
    const template = this.buildTemplate(
      WhatsAppTemplateName.DMS_COMPLAINT_CREATED,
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

  async sendComplaintStatusUpdatedNotification(
    to: string,
    params: DmsComplaintStatusUpdatedParams,
  ): Promise<WhatsAppApiResponse> {
    const template = this.buildTemplate(
      WhatsAppTemplateName.DMS_COMPLAINT_STATUS_UPDATED,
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

  async sendComplaintActionUpdatedNotification(
    to: string,
    params: DmsComplaintActionUpdatedParams,
  ): Promise<WhatsAppApiResponse> {
    const template = this.buildTemplate(
      WhatsAppTemplateName.DMS_COMPLAINT_ACTION_UPDATED,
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

  private buildTemplate(
    templateName: WhatsAppTemplateName,
    bodyTexts: string[],
    languageCode = 'en',
  ): SendWhatsAppTemplateOptions['template'] {
    const parameters = bodyTexts.map((text) => ({
      type: WhatsAppParameterType.TEXT as const,
      text,
    }));

    const components: WhatsAppComponent[] = [
      {
        type: WhatsAppComponentType.BODY,
        parameters,
      },
    ];

    return {
      name: templateName,
      language: { code: languageCode },
      components,
    };
  }

  async sendDealerRequestApproved(
    to: string,
    params: DealerRequestApprovedParams,
  ): Promise<WhatsAppApiResponse> {
    const template = this.buildTemplate(
      WhatsAppTemplateName.DMS_ACCOUNT_APPROVED,
      [
        params.contactPersonDealerName,
        params.email,
        params.manufacturerName,
        params.approvalDate,
      ],
    );
    return this.sendTemplate({ to, template });
  }

  async sendDealerRequestRejected(
    to: string,
    params: DealerRequestRejectedParams,
  ): Promise<WhatsAppApiResponse> {
    const template = this.buildTemplate(
      WhatsAppTemplateName.DMS_ACCOUNT_REJECTED,
      [
        params.contactPersonDealerName,
        params.email,
        params.manufacturerName,
        params.rejectionDate,
      ],
    );
    return this.sendTemplate({ to, template });
  }

  async sendSubscriptionAllottedToDealerAndManufacturer(
    to: string,
    params: DMSSubscriptionAllottedDealerParams,
  ): Promise<WhatsAppApiResponse> {
    const template = this.buildTemplate(
      WhatsAppTemplateName.DMS_SUBSCRIPTION_ALLOTTED,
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

  async sendDeliveryOrderCreated(
    to: string,
    params: DeliveryOrderCreatedParams,
  ): Promise<WhatsAppApiResponse> {
    const template = this.buildTemplate(
      WhatsAppTemplateName.DMS_DELIVERY_ORDER_CREATED,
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
}
