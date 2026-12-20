import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import 'reflect-metadata';
import { AppExceptionFilter } from './shared/filters/app-exception.filter';
import cookieParser from 'cookie-parser';
import { json, NextFunction, Request, Response, urlencoded } from 'express';
import { FileLogger } from './shared/logger/file-logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'debug'],
  });
  app.use(
    json({
      limit: '50mb',
      // Webhook signatures are checked against the exact bytes received,
      // so keep the raw body for the payment webhook routes.
      verify: (req: Request & { rawBody?: Buffer }, _res, buf: Buffer) => {
        if (req.originalUrl?.startsWith('/api/payments/webhooks/')) {
          req.rawBody = buf;
        }
      },
    }),
  );
  app.use(urlencoded({ extended: true, limit: '50mb' }));

  const logger = app.get(FileLogger);

  app.use(cookieParser());

  const frontendBaseUrl = app
    .get(ConfigService)
    .getOrThrow<string>('FRONTEND_BASE_URL');

  app.enableCors({
    origin: [new URL(frontendBaseUrl).origin],
    methods: 'GET,POST,PUT,PATCH,DELETE',
    credentials: true,
  });

  app.use((req: Request, res: Response, next: NextFunction) => {
    logger.log(`${req.method} ${req.originalUrl}`);
    next();
  });

  app.useGlobalFilters(new AppExceptionFilter());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.setGlobalPrefix('api');
  await app.listen(process.env.PORT ?? 3001);
  logger.log(`Server is running on port ${process.env.PORT ?? 3001}`);
}

bootstrap().catch((err) => {
  console.error('Error starting server:', err);
});
