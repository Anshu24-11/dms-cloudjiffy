import { Injectable } from '@nestjs/common';

@Injectable()
export class ManufacturerService {
  getHello(): string {
    return 'Hello World!';
  }
}
