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

@Catch(HttpException, EntityNotFoundError)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost): any {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof ValidationException) {
      const errors = exception.getResponse() as any[];

      const getFirstError = (
        error: any,
        parentPath = '',
      ): { message: string | null; path: string | null } => {
        const currentPath = parentPath
          ? `${parentPath}.${error.property}`
          : error.property;

        if (error.constraints) {
          return {
            message: Object.values(error.constraints)[0] as string,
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

      return response.status(HttpStatus.UNPROCESSABLE_ENTITY).json({
        isError: true,
        code: HttpStatus.UNPROCESSABLE_ENTITY,
        message,
        data: {},
      });
    }

    if (exception instanceof EntityNotFoundError) {
      return response.status(HttpStatus.NOT_FOUND).json({
        isError: true,
        code: HttpStatus.NOT_FOUND,
        message: 'Resource not found',
        data: {},
      });
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      const message =
        typeof exceptionResponse === 'string'
          ? exceptionResponse
          : (exceptionResponse as any).message || 'An error occurred';

      return response.status(status).json({
        isError: true,
        code: status,
        message,
        data: {},
      });
    }

    return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      isError: true,
      code: HttpStatus.INTERNAL_SERVER_ERROR,
      message: exception.message || 'Internal server error',
      data: {},
    });
  }
}
