import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions, MessagePattern } from '@nestjs/microservices';
import { Controller, Module } from '@nestjs/common';

@Controller()
class ServiceBController {
  @MessagePattern({ cmd: 'process' })
  handleProcess(data: any) {
    return { service: 'service-b', processed: true, data };
  }
}

@Module({ controllers: [ServiceBController] })
class ServiceBModule {}

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(ServiceBModule, {
    transport: Transport.TCP,
    options: { host: '127.0.0.1', port: 4000 },
  });
  await app.listen();
  console.log('service-b (TCP microservice) listening on 127.0.0.1:4000');
}

bootstrap();
