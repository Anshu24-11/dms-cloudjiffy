import { HttpException } from '@nestjs/common';

export class ValidationException extends HttpException {
  constructor(message: string | Record<string, any>) {
    super(message, 422);
  }
}
