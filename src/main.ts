import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  const config = new DocumentBuilder()
    .setTitle('FreelanceHub API')
    .setDescription(
      'API para gestión de servicios freelance - Plataforma de publicación y contratación',
    )
    .setVersion('1.0.0')
    .addBearerAuth()
    .addTag('auth', 'Autenticación con JWT')
    .addTag('users', 'Gestión de usuarios')
    .addTag('services', 'Gestión de servicios (requiere autenticación)')
    .addTag('public', 'Servicios públicos (sin autenticación)')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Aplicación ejecutándose en http://localhost:${port}`);
  console.log(`Swagger disponible en http://localhost:${port}/api`);
}
bootstrap();
