import { Controller,Get,Post,Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from 'src/users/users.service';
import { CreateUserDto } from './dto/user.dto';
import { LoginDto } from './dto/login.dto';



@Controller('auth')
export class AuthController {
    constructor(private readonly authservice: AuthService, private readonly userservice:UsersService ){}

    @Post('register')
    async register (@Body() dto: CreateUserDto){
        return this.userservice.create(dto)
    }

    @Post('login')
    async login (@Body() dto: LoginDto){
        const user = await this.authservice.validateUser(dto.email,dto.password)
        return this.authservice.login(user);
    }
}
