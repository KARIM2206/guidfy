import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestExpressApplication } from '@nestjs/platform-express';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { join } from 'path';
import { setupSwagger } from './swagger';

export async function configureApp(app: NestExpressApplication): Promise<void> {
  const configService = app.get(ConfigService);
  const port = configService.get<number>('port') || 8000;
  const configuredOrigins = configService.get<string[]>('allowedOrigins') || [
    'http://localhost:3000',
    'http://localhost:5000',
  ];
  const allowedOrigins = Array.from(
    new Set([
      ...configuredOrigins,
      `http://localhost:${port}`,
      `http://127.0.0.1:${port}`,
    ]),
  );

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      crossOriginEmbedderPolicy: false,
    }),
  );

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS: Origin ${origin} not allowed`), false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-API-Version',
      'x-internal-token',
    ],
    exposedHeaders: ['Set-Cookie'],
  });

  app.use(cookieParser());

  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 300,
      standardHeaders: true,
      legacyHeaders: false,
      message: {
        success: false,
        error: 'Too many requests, please try again later.',
      },
      skip: (req) => req.method === 'OPTIONS' || process.env.NODE_ENV === 'test',
    }),
  );

  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads',
  });

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  setupSwagger(app);
}
