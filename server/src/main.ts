import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as dotenv from 'dotenv';
import * as path from 'path';

async function bootstrap() {
  // Load environment variables from .env file
  dotenv.config({ path: path.join(process.cwd(), '.env') });

  const app = await NestFactory.create(AppModule);

  // Enable CORS for frontend requests
  app.enableCors({
    origin: '*', // Allow all for development MVP
    methods: 'GET,POST,PUT,DELETE,OPTIONS',
    credentials: true,
  });

  // Setup Swagger API Documentation
  const swaggerConfig = new DocumentBuilder()
    .setTitle('AdSpace Prime AI Chatbot API')
    .setDescription('The advertising chatbot and public catalog API documentation.')
    .setVersion('1.0.0')
    .addTag('inventory', 'Endpoints for managing physical billboard properties')
    .addTag('chat', 'Endpoints for conversational AI interaction and LLM providers')
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document);

  // Attach global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    })
  );

  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log(`NestJS WebSocket Chat Backend running on: http://localhost:${port}`);
}
bootstrap();
