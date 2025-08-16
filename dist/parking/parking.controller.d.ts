import { ParkingService } from './parking.service';
import { CreateParkingDto } from './dto/create-parking.dto';
import { ExpandParkingDto } from './dto/expand-parking.dto';
import { ParkCarDto } from './dto/park-car.dto';
import { ClearDto } from './dto/clear.dto';
export declare class ParkingController {
    private readonly parkingService;
    constructor(parkingService: ParkingService);
    createParking(body: CreateParkingDto): {
        total_slot: number;
    };
    expandParking(body: ExpandParkingDto): {
        total_slot: number;
    };
    park(body: ParkCarDto): {
        allocated_slot_number: number;
    };
    clear(body: ClearDto): {
        freed_slot_number: number;
    };
    status(): {
        slot_no: number;
        registration_no: string;
        color: string;
    }[];
    registrationNumbers(color: string): string[];
    slotNumbersByColor(color: string): number[];
    slotNumberByRegistration(registration_no: string): {
        slot_number: number;
    };
}
