import { Injectable, } from '@nestjs/common';
import { User } from './users.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from 'src/auth/dto/user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private repo : Repository<User>){}

    async create(dto:CreateUserDto){
        const hashed = await bcrypt.hash(dto.password,10);
        const user = this.repo.create ({...dto,password:hashed})
        return this.repo.save(user);
    }


    async findByEmail(email:string){
        return this.repo.findOne({where:{email}});
    }
}
