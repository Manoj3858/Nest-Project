import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Flight } from './flight.entity';
import { Repository } from 'typeorm';

@Injectable()
export class FlightsService {
    constructor(@InjectRepository(Flight) private repo:Repository<Flight>){}


    findAll(){
        return this.repo.find();
    }

    findOne(id:number){
        return this.repo.findOne({where:{id}});
    }
}
