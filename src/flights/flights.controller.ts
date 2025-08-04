import { Controller,Get,Param,ParseIntPipe,Post } from '@nestjs/common';
import { FlightsService } from './flights.service';

@Controller('flights')
export class FlightsController {
    constructor(private service:FlightsService){}


    @Get()
    findAll() {
        return this.service.findAll();
    }


    @Get('id')
    findOne(@Param('id', ParseIntPipe) id:number){

        return this.service.findOne(id);
           
    }
}
