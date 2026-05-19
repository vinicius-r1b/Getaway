import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { json } from 'express';
import { setupProxy } from './proxy.middleware';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(helmet());
  app.use(json({ limit: '5mb' }));
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Register HTTP proxy routes (ex: /service-a -> http://localhost:3001)
  setupProxy(app);

  await app.listen(3000);
  console.log('API Gateway listening on http://localhost:3000');
}

bootstrap();
