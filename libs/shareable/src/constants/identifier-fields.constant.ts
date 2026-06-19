/**
 * Common identifier fields used in sync APIs
 * Add new identifier fields here when creating new sync APIs
 *
 * These fields are used to identify records in validation error messages
 * Example: [CMP_CODE: 9999] data[0].CMP_NAME: CMP_NAME should not be empty
 */
export const IDENTIFIER_FIELDS = [
  'CMP_CODE', // Company
  'ITM_CODE', // Item
  'LOT_NMBR', // Lot
  'IHD_CODE', // Item Head Code
  'IGP_CODE', // Item Group Code
  'HSN_CODE', // HSN Code
  'DEG_CODE', // Design
  'EFF_DATE', // Price List
  'ADR_CODE', // Party
  'GRP_CODE', // Party Group
  'LED_CODE', // Party Mapping
  'SUB_GRAD', // Sub-Grade
  'PAY_CODE', // Payment Term
];
