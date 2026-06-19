import { ValidationError } from 'class-validator';
import { IDENTIFIER_FIELDS } from '@shareable/constants';
import {
  FormattedValidationError,
  IdentifierInfo,
  ValidationErrorFormatterOptions,
} from '@shareable/interface';

/**
 * Shared utility class for formatting validation errors
 * Used by both SyncExceptionFilter and LoggingInterceptor
 */
export class ValidationErrorFormatter {
  private identifierField?: string;

  constructor(options: ValidationErrorFormatterOptions = {}) {
    this.identifierField = options.identifierField;
  }

  /**
   * Detects the identifier field from the object value
   * Uses IDENTIFIER_FIELDS constant for auto-detection
   */
  detectIdentifier(value: any): IdentifierInfo | null {
    if (!value || typeof value !== 'object') {
      return null;
    }

    // If specific identifier field is set, use it
    if (this.identifierField) {
      const fieldValue = value[this.identifierField];
      if (['string', 'number'].includes(typeof fieldValue)) {
        return { field: this.identifierField, value: fieldValue };
      }
      return null;
    }

    // Auto-detect from IDENTIFIER_FIELDS
    for (const field of IDENTIFIER_FIELDS) {
      if (value[field] && ['string', 'number'].includes(typeof value[field])) {
        return { field, value: value[field] };
      }
    }

    return null;
  }

  /**
   * Format validation errors into structured objects
   * Used for JSON API responses
   */
  formatToObjects(
    errors: ValidationError[],
    parentPath = '',
  ): FormattedValidationError[] {
    const formattedErrors: FormattedValidationError[] = [];

    for (const error of errors) {
      const propertyPath = parentPath
        ? `${parentPath}.${error.property}`
        : error.property;

      // Direct constraints
      if (error.constraints) {
        const messages = Object.values(error.constraints);
        for (const message of messages) {
          formattedErrors.push({
            field: propertyPath,
            message: message,
          });
        }
      }

      // Nested errors (children)
      if (error.children && error.children.length > 0) {
        if (error.property === 'data') {
          // Array validation
          for (const childError of error.children) {
            const index = Number(childError.property);
            if (!isNaN(index)) {
              if (childError.children && childError.children.length > 0) {
                const identifier = this.detectIdentifier(childError.value);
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
          // Regular nested object - recurse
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

  /**
   * Format array item errors into structured objects
   */
  private formatArrayItemToObjects(
    errors: ValidationError[],
    index: number,
    identifier: IdentifierInfo | null,
  ): FormattedValidationError[] {
    const formattedErrors: FormattedValidationError[] = [];

    for (const error of errors) {
      if (error.constraints) {
        const messages = Object.values(error.constraints);
        for (const message of messages) {
          const formattedError: FormattedValidationError = {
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

      // Handle deeply nested errors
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

  /**
   * Format validation errors into string messages
   * Used for logging
   */
  formatToStrings(errors: ValidationError[], parentPath = ''): string[] {
    const messages: string[] = [];

    for (const error of errors) {
      const propertyPath = parentPath
        ? `${parentPath}.${error.property}`
        : error.property;

      // Direct constraints
      if (error.constraints) {
        const constraintMessages = Object.values(error.constraints);
        for (const msg of constraintMessages) {
          messages.push(`${propertyPath}: ${msg}`);
        }
      }

      // Nested errors (children)
      if (error.children && error.children.length > 0) {
        if (error.property === 'data') {
          // Array validation
          for (const childError of error.children) {
            const index = Number(childError.property);
            if (!isNaN(index)) {
              if (childError.children && childError.children.length > 0) {
                const identifier = this.detectIdentifier(childError.value);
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
          // Regular nested object - recurse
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

  /**
   * Format array item errors into string messages
   */
  private formatArrayItemToStrings(
    errors: ValidationError[],
    index: number,
    identifier: IdentifierInfo | null,
  ): string[] {
    const messages: string[] = [];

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

      // Handle deeply nested errors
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

  /**
   * Build a single error message string from formatted errors
   * Used for API error response message field
   */
  buildErrorMessage(errors: FormattedValidationError[]): string {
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
