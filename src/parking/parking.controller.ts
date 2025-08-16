import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ParkingService } from './parking.service';
import { CreateParkingDto } from './dto/create-parking.dto';
import { ExpandParkingDto } from './dto/expand-parking.dto';
import { ParkCarDto } from './dto/park-car.dto';
import { ClearDto } from './dto/clear.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Parking')
@Controller()
export class ParkingController {
    constructor(private readonly parkingService: ParkingService) { }

    @Post('parking_lot')
    @ApiOperation({ summary: 'Initialize parking lot' })
    @ApiResponse({ status: 201, description: 'Parking lot created' })
    createParking(@Body() body: CreateParkingDto) {
        return this.parkingService.createParkingLot(body.no_of_slot);
    }

    @Patch('parking_lot')
    @ApiOperation({ summary: 'Expand parking lot' })
    expandParking(@Body() body: ExpandParkingDto) {
        return this.parkingService.expandParkingLot(body.increment_slot);
    }

    @Post('park')
    @ApiOperation({ summary: 'Park a car' })
    park(@Body() body: ParkCarDto) {
        return this.parkingService.parkCar(body.car_reg_no, body.car_color);
    }

    @Post('clear')
    @ApiOperation({ summary: 'Clear a slot by slot number or registration' })
    clear(@Body() body: ClearDto) {
        if (body.slot_number) return this.parkingService.clearBySlot(body.slot_number);
        if (body.car_registration_no) return this.parkingService.clearByRegistration(body.car_registration_no);
        throw new Error('Please provide slot_number or car_registration_no');
    }

    @Get('status')
    @ApiOperation({ summary: 'Get current parking lot status' })
    status() {
        return this.parkingService.getStatus();
    }

    @Get('registration_numbers/:color')
    @ApiOperation({ summary: 'Get registration numbers by car color' })
    registrationNumbers(@Param('color') color: string) {
        return this.parkingService.getRegistrationNumbersByColor(color);
    }

    @Get('slot_numbers/:color')
    @ApiOperation({ summary: 'Get slot numbers by car color' })
    slotNumbersByColor(@Param('color') color: string) {
        return this.parkingService.getSlotNumbersByColor(color);
    }

    @Get('slot_number/:registration_no')
    @ApiOperation({ summary: 'Get slot number by car registration number' })
    slotNumberByRegistration(@Param('registration_no') registration_no: string) {
        return this.parkingService.getSlotNumberByRegistration(registration_no);
    }
}
