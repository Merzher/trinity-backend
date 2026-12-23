import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { JsonLogger } from './common/logging/json-logger.service';
import './common/logging/request-id';

async function bootstrap() {
  const logger = new JsonLogger();
  const app = await NestFactory.create(AppModule, { logger });
  await app.listen(process.env.PORT ?? 3000);
  logger.log('application.started', {
    context: 'Bootstrap',
    port: process.env.PORT ?? 3000,
  });
}
bootstrap();
