// MODULO PRINCIPAL DE LA APLICACION
import { Module } from '@nestjs/common';

// Modulo de configuracion de entorno .ENV
import { ConfigModule } from '@nestjs/config';

// Modulo creados por nosotros
import { UsersModule } from './users/users.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
      isGlobal: true,
    }),
    UsersModule
  ],
})
export class AppModule { }
