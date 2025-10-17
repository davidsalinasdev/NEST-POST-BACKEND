import { Module } from '@nestjs/common';

// Servicios
import { UsersService } from './services/users.service';

// Controladores
import { UsersController } from './controllers/users.controller';

@Module({
  providers: [UsersService],
  controllers: [UsersController]
})
export class UsersModule { }
