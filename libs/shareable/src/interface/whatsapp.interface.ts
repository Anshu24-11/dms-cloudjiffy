import { WhatsAppComponentType, WhatsAppParameterType } from '@shareable/enum';

export interface WhatsAppTextParameter {
  type: WhatsAppParameterType.TEXT;
  text: string;
}

export type WhatsAppParameter = WhatsAppTextParameter;

export interface WhatsAppComponent {
  type: WhatsAppComponentType;
  parameters: WhatsAppParameter[];
}

export interface WhatsAppTemplateMessage {
  name: string;
  language: {
    code: string;
  };
  components: WhatsAppComponent[];
}

export interface SendWhatsAppTemplateOptions {
  to: string;
  template: WhatsAppTemplateMessage;
}

export interface WhatsAppApiPayload {
  messaging_product: 'whatsapp';
  to: string;
  type: 'template';
  template: WhatsAppTemplateMessage;
}

export interface WhatsAppApiResponse {
  messaging_product: string;
  contacts: { input: string; wa_id: string }[];
  messages: { id: string }[];
}
