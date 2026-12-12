import { Injectable } from '@nestjs/common';
import { PowerService } from '../power/power.service.js';

@Injectable()
export class CpuService {
  constructor(private powerService: PowerService) {}

  compute(a: number, b: number) {
    console.log('drawing 10watts of power from power service');
    this.powerService.supplyPower(10);

    return a + b;
  }
}
