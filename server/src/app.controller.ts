import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('App')
@Controller()
export class AppController {
  @Get()
  @ApiOperation({ summary: 'API durum kontrolü' })
  getHello() {
    return {
      message: 'E-Ticaret API is running!',
      version: '1.0.0',
      docs: '/api',
    };
  }
}
