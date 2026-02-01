import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,            // Strip properties that are not mentioned in the DTO
    forbidNonWhitelisted: true  // Throw an error if non-whitelisted properties are present
  }));

  await app.listen(process.env.PORT ?? 3000);
  app.enableShutdownHooks();        // Enable shutdown hooks to call onApplicationShutdown methods
}
bootstrap();
