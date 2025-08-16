import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './entities/car.interface';
import { MinHeap } from './min-heap';

@Injectable()
export class ParkingService {
    private totalSlots = 0;
    private available: MinHeap = new MinHeap();
    private occupied: Map<number, Car> = new Map();
    private regToSlot: Map<string, number> = new Map();
    private colorToSlots: Map<string, Set<number>> = new Map();

    createParkingLot(noOfSlots: number) {
        if (this.totalSlots > 0) throw new BadRequestException('Parking lot already initialized');
        this.totalSlots = noOfSlots;
        for (let i = 1; i <= noOfSlots; i++) this.available.insert(i);
        return { total_slot: this.totalSlots };
    }

    expandParkingLot(increment: number) {
        if (this.totalSlots === 0) throw new BadRequestException('Parking lot not initialized yet');
        const start = this.totalSlots + 1;
        this.totalSlots += increment;
        for (let i = start; i <= this.totalSlots; i++) this.available.insert(i);
        return { total_slot: this.totalSlots };
    }

    parkCar(regNo: string, color: string) {
        if (this.totalSlots === 0) throw new BadRequestException('Parking lot not initialized yet');
        if (this.regToSlot.has(regNo)) throw new ConflictException('Car with this registration already parked');
        const slot = this.available.extractMin();
        if (slot === undefined) throw new BadRequestException('Parking lot is full');
        const car: Car = { registrationNo: regNo, color };
        this.occupied.set(slot, car);
        this.regToSlot.set(regNo, slot);
        const set = this.colorToSlots.get(color) ?? new Set<number>();
        set.add(slot);
        this.colorToSlots.set(color, set);
        return { allocated_slot_number: slot };
    }

    clearBySlot(slotNumber: number) {
        if (!this.occupied.has(slotNumber)) throw new NotFoundException('Slot is already free or was never occupied');
        const car = this.occupied.get(slotNumber)!;
        this.occupied.delete(slotNumber);
        this.regToSlot.delete(car.registrationNo);
        const set = this.colorToSlots.get(car.color);
        if (set) {
            set.delete(slotNumber);
            if (set.size === 0) this.colorToSlots.delete(car.color);
        }
        this.available.insert(slotNumber);
        return { freed_slot_number: slotNumber };
    }

    clearByRegistration(regNo: string) {
        const slot = this.regToSlot.get(regNo);
        if (!slot) throw new NotFoundException('Car with given registration number not found');
        return this.clearBySlot(slot);
    }

    getStatus() {
        const result = Array.from(this.occupied.entries())
            .sort((a, b) => a[0] - b[0])
            .map(([slot, car]) => ({
                slot_no: slot,
                registration_no: car.registrationNo,
                color: car.color
            }));
        return result;
    }

    getRegistrationNumbersByColor(color: string) {
        const set = this.colorToSlots.get(color);
        if (!set) return [];
        const regs: string[] = [];
        for (const slot of Array.from(set).sort((a, b) => a - b)) {
            const car = this.occupied.get(slot);
            if (car) regs.push(car.registrationNo);
        }
        return regs;
    }

    getSlotNumbersByColor(color: string) {
        const set = this.colorToSlots.get(color);
        if (!set) return [];
        return Array.from(set).sort((a, b) => a - b);
    }

    getSlotNumberByRegistration(regNo: string) {
        const slot = this.regToSlot.get(regNo);
        if (!slot) throw new NotFoundException('Car with given registration number not found');
        return { slot_number: slot };
    }
}
