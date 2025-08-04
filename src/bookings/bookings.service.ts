import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Flight } from 'src/flights/flight.entity';
import { Repository } from 'typeorm';
import { Bookings } from './bookings.entity';

@Injectable()
export class BookingsService {
    constructor(@InjectRepository(Bookings) private bookingRepo:Repository<Bookings>,
                  @InjectRepository(Flight) private flightRepo:Repository<Flight> ){}


        async createbooking (userId:number ,flightId: number , seats:number){
           const flight = awit this.flightRepo.findOne({where:})

        }       
}
