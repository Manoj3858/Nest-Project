import { Flight } from "src/flights/flight.entity";
import { User } from "src/users/users.entity";
import { CreateDateColumn,Column,ManyToOne, Entity,PrimaryGeneratedColumn, JoinColumn } from "typeorm";


@Entity()

export class Bookings{
     @PrimaryGeneratedColumn() id:number;

     @ManyToOne(()=> User)
     @JoinColumn()
     user:User;


     @ManyToOne(()=>Flight)
     @JoinColumn()
     flight:Flight;


     @Column() seats:number;
     @Column('decimal') totalPrice: number;
     @Column({default: 'CONFIRMED'}) status:string;
     @CreateDateColumn() bookingDate: Date;  
}