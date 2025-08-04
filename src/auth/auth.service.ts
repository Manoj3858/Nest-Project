import { Injectable,UnauthorizedException ,} from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';



@Injectable()
export class AuthService {

    constructor(private readonly usersService: UsersService, private jwt: JwtService) {}

    async validateUser(email: string, password: string):Promise<any> {
        const user = await this.usersService.findByEmail(email);
        if (!user || user.password !== password ){
            throw new UnauthorizedException('Invalid credentials');
        } 
        return user;

    }

    async login(user: any) {
        const payload = {email: user.email, sub: user.id};
        return {
            access_token: this.jwt.sign(payload),

        }
    }
        


}
