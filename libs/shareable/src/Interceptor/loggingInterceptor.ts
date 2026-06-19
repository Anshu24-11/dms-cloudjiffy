import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { catchError, Observable, throwError } from 'rxjs';
import { tap } from 'rxjs/operators';
import { FileLogger } from '../modules/logger/fileLogger';
import { ValidationException } from '../exception/validation-exception';
import { ValidationError } from 'class-validator';
import { ValidationErrorFormatter } from '@shareable/utils';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private formatter: ValidationErrorFormatter;

  constructor(private readonly logger: FileLogger) {
    // Use auto-detection mode (no specific identifier field)
    this.formatter = new ValidationErrorFormatter();
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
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
      tap((response) => {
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
      catchError((error) => {
        const responseTime = `${Date.now() - now}ms`;

        // Extract detailed error message
        let errorMessage = error.message;
        let validationErrors: string[] = [];

        if (error instanceof ValidationException) {
          const response = error.getResponse();
          if (Array.isArray(response)) {
            validationErrors = this.formatter.formatToStrings(
              response as ValidationError[],
            );
            errorMessage = validationErrors.join('; ') || 'Validation failed';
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
        return throwError(() => error);
      }),
    );
  }
}
