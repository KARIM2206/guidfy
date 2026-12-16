import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { configureApp } from './app.setup';
import { RealtimeService } from './modules/communication/realtime/realtime.service';

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  await configureApp(app);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('port') || 8000;
  const allowedOrigins = configService.get<string[]>('allowedOrigins') || [
    'http://localhost:3000',
  ];

  const realtimeService = app.get(RealtimeService);
  realtimeService.attachServer(app.getHttpServer(), allowedOrigins);

  await app.listen(port);
  logger.log(`Guidfy NestJS API running on http://localhost:${port}/api`);
  logger.log(`Swagger Docs available at http://localhost:${port}/api/docs`);
}

bootstrap();
