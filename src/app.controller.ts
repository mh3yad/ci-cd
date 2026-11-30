import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    var name = "ayad";
    return this.appService.getHello(name);
  }

  @Get('/test')
  test(): string {
    return 'Hi from new endpoint for testing';
  }
}
