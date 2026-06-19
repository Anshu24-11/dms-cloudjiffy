import { Controller, Get } from '@nestjs/common';
import { DealerService } from './dealer.service';

@Controller()
export class DealerController {
  constructor(private readonly dealerService: DealerService) {}

  @Get()
  getHello(): string {
    return this.dealerService.getHello();
  }
}
