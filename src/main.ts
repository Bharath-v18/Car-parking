import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // Enable validation globally
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

    // Swagger setup
    const config = new DocumentBuilder()
        .setTitle('Parking Lot API')
        .setDescription('REST API for managing parking lot operations')
        .setVersion('1.0')
        .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);

    await app.listen(3000);
    console.log('🚗 Parking API running at http://localhost:3000');
    console.log('📖 Swagger Docs available at http://localhost:3000/api');
}
bootstrap();
