import { Controller, Get } from '@nestjs/common';

// Servicios
import { UsersService } from '../services/users.service';


@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService) { }

    @Get('say-hello')
    getHello(): string {
        return this.userService.getHello();
    }
}
