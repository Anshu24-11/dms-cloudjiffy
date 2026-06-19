/**
 * Structured validation error for JSON responses
 */
export interface FormattedValidationError {
  field: string;
  message: string;
  index?: number;
  identifier?: string;
}

/**
 * Identifier info detected from validation error value
 */
export interface IdentifierInfo {
  field: string;
  value: string;
}

/**
 * Options for validation error formatting
 */
export interface ValidationErrorFormatterOptions {
  /**
   * Specific identifier field to use (e.g., 'CMP_CODE')
   * If not provided, will auto-detect from IDENTIFIER_FIELDS
   */
  identifierField?: string;
}
