import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { EntityNotFoundError } from 'typeorm';
import { ValidationException } from './validation-exception';
import { ValidationError } from 'class-validator';
import { ValidationErrorFormatter } from '@shareable/utils';

interface SyncExceptionFilterOptions {
  identifierField?: string; // e.g., 'CMP_CODE', 'ITEM_CODE', 'ORD_CODE'
}

@Catch(HttpException, EntityNotFoundError)
export class SyncExceptionFilter implements ExceptionFilter {
  private formatter: ValidationErrorFormatter;
  private identifierField: string;

  constructor(options: SyncExceptionFilterOptions = {}) {
    this.identifierField = options.identifierField || 'CMP_CODE';
    this.formatter = new ValidationErrorFormatter({
      identifierField: this.identifierField,
    });
  }

  catch(exception: any, host: ArgumentsHost): any {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof ValidationException) {
      const exceptionResponse = exception.getResponse();
      const errors = this.formatter.formatToObjects(
        exceptionResponse as ValidationError[],
      );
      const errorMessage = this.formatter.buildErrorMessage(errors);

      return response.status(HttpStatus.UNPROCESSABLE_ENTITY).json({
        status: 0,
        data: '',
        error: errorMessage || 'Validation failed',
        errors: errors,
      });
    }

    if (exception instanceof EntityNotFoundError) {
      return response.status(HttpStatus.NOT_FOUND).json({
        status: 0,
        data: '',
        error: 'Resource not found',
        errors: [],
      });
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      const errorMessage =
        typeof exceptionResponse === 'string'
          ? exceptionResponse
          : (exceptionResponse as any).message || 'An error occurred';

      return response.status(status).json({
        status: 0,
        data: '',
        error: errorMessage,
        errors: [],
      });
    }

    return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      status: 0,
      data: '',
      error: exception.message || 'Internal server error',
      errors: [],
    });
  }
}
