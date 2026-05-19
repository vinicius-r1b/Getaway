import { Controller, Post, Body, Get } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

@Controller()
export class GatewayController {
  constructor(@Inject('SERVICE_B') private readonly client: ClientProxy) {}

  // Example endpoint that proxies to a TCP microservice
  @Post('service-b')
  async postToServiceB(@Body() body: any) {
    const result = await lastValueFrom(this.client.send({ cmd: 'process' }, body));
    return result;
  }

  // health check
  @Get('health')
  health() {
    return { status: 'ok' };
  }
}
