// MODULO PRINCIPAL DE LA APLICACION
import { Module } from '@nestjs/common';

// Modulo creados por nosotros
import { UsersModule } from './users/users.module';


@Module({
  imports: [UsersModule],
})
export class AppModule { }
