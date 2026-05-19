import { Module } from '@nestjs/common';
import { GatewayController } from '../gateway.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'SERVICE_B',
        transport: Transport.TCP,
        options: { host: '127.0.0.1', port: 4000 },
      },
    ]),
  ],
  controllers: [GatewayController],
})
export class GatewayModule {}
