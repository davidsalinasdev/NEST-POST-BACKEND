import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import morgan from 'morgan';

async function bootstrap() { // Función principal de arranque de la aplicación

  const app = await NestFactory.create(AppModule);


  //1.- ******Debugging, monitoreo de tráfico, auditoría y análisis de rendimiento de tu API con MORGAN********
  app.use(morgan('dev'));
  // ******FIN Debugging, monitoreo de tráfico, auditoría y análisis de rendimiento de tu API con MORGAN********


  //2.- ******Configuración del puerto desde el .env ********
  const configService = app.get(ConfigService);
  const port = configService.get<string>('PORT');
  if (!port) {
    throw new Error('La variable de entorno PORT no está definida');
  }
  await app.listen(port);
  // console.log(`Aplicación ejecutándose en el puerto: ${await app.getUrl()}`);
  // ******FIN Configuración del puerto desde el .env ********


}
bootstrap();
