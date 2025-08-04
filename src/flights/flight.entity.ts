import { PrimaryGeneratedColumn,Column, Entity } from "typeorm";


@Entity()
export class Flight {
    @PrimaryGeneratedColumn() id: number; 
    @Column()  airline : string;
    @Column()  departure : string;
    @Column()  arrival : string;
    @Column()  departureTime : Date;
    @Column()  arrivalTime : Date;
    @Column('decimal')price : number;
    @Column()  seatsAvalaible : number;
}