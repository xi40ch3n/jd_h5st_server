/**
 * File: app.controller.ts
 * Description: 健康检测
 * Author: zhx47
 */

import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { join } from 'node:path';
import { ResBaseDto } from './dto/res.dto';

@Controller()
export class AppController {
  @Get('/health')
  getHello(): ResBaseDto<string> {
    return new ResBaseDto<string>('OK');
  }

  @Get('/calculator')
  getCalculatorPage(@Res() res: Response): void {
    res.sendFile(join(process.cwd(), 'public', 'calculator.html'));
  }
}
