import { SubscriptionTypeEnum } from '@shareable/enum';

export interface SubscriptionActivatedParams {
  contactPerson: string;
  manufacturerName: string;
  subscriptionType: SubscriptionTypeEnum;
  subscriptionEndDate: string;
}

export interface DealerRequestApprovedParams {
  contactPersonDealerName: string;
  email: string;
  manufacturerName: string;
  approvalDate: string;
}

export interface DealerRequestRejectedParams {
  contactPersonDealerName: string;
  email: string;
  manufacturerName: string;
  rejectionDate: string;
}

export interface PriceListUploadParams {
  contactPerson: string;
  manufacturerName: string;
  effectiveDate: string;
}

export interface DmsNewDocumentsUploadedParams {
  contactPerson: string;
  manufacturerName: string;
  documentType: string;
  uploadDate: string;
}

export interface DmsComplaintCreatedParams {
  contactPerson: string;
  complaintNumber: string;
  dealerName: string;
  complaintDate: string;
  manufacturerName: string;
}

export interface DMSSubscriptionAllottedDealerParams {
  contactPerson: string;
  email: string;
  manufacturerOrDealerName: string;
  subscriptionType: SubscriptionTypeEnum;
  allotmentDate: string;
}

export interface DmsComplaintStatusUpdatedParams {
  contactPerson: string;
  complaintNumber: string;
  dealerName: string;
  complaintStatus: string;
  updatedDate: string;
  manufacturerName: string;
}

export interface DeliveryOrderCreatedParams {
  contactPerson: string;
  dealerName: string;
  orderNumber: string;
  deliveryOrderNumber: string;
  deliveryOrderDate: string;
  deliveryOrderQuantity: string;
  manufacturerName: string;
}

export interface DmsComplaintActionUpdatedParams {
  contactPerson: string;
  complaintNumber: string;
  dealerName: string;
  complaintStatus: string;
  actionLogDescription: string;
  actionDate: string;
  manufacturerName: string;
}
