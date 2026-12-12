import { Injectable } from '@nestjs/common';
import { PowerService } from '../power/power.service.js';

@Injectable()
export class DiskService {
  constructor(private powerService: PowerService) {}

  getData() {
    console.log('drawing 5 watts from power service');
    this.powerService.supplyPower(5);
    return 'data!';
  }
}
