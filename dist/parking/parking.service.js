"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParkingService = void 0;
const common_1 = require("@nestjs/common");
const min_heap_1 = require("./min-heap");
let ParkingService = class ParkingService {
    constructor() {
        this.totalSlots = 0;
        this.available = new min_heap_1.MinHeap();
        this.occupied = new Map();
        this.regToSlot = new Map();
        this.colorToSlots = new Map();
    }
    createParkingLot(noOfSlots) {
        if (this.totalSlots > 0)
            throw new common_1.BadRequestException('Parking lot already initialized');
        this.totalSlots = noOfSlots;
        for (let i = 1; i <= noOfSlots; i++)
            this.available.insert(i);
        return { total_slot: this.totalSlots };
    }
    expandParkingLot(increment) {
        if (this.totalSlots === 0)
            throw new common_1.BadRequestException('Parking lot not initialized yet');
        const start = this.totalSlots + 1;
        this.totalSlots += increment;
        for (let i = start; i <= this.totalSlots; i++)
            this.available.insert(i);
        return { total_slot: this.totalSlots };
    }
    parkCar(regNo, color) {
        if (this.totalSlots === 0)
            throw new common_1.BadRequestException('Parking lot not initialized yet');
        if (this.regToSlot.has(regNo))
            throw new common_1.ConflictException('Car with this registration already parked');
        const slot = this.available.extractMin();
        if (slot === undefined)
            throw new common_1.BadRequestException('Parking lot is full');
        const car = { registrationNo: regNo, color };
        this.occupied.set(slot, car);
        this.regToSlot.set(regNo, slot);
        const set = this.colorToSlots.get(color) ?? new Set();
        set.add(slot);
        this.colorToSlots.set(color, set);
        return { allocated_slot_number: slot };
    }
    clearBySlot(slotNumber) {
        if (!this.occupied.has(slotNumber))
            throw new common_1.NotFoundException('Slot is already free or was never occupied');
        const car = this.occupied.get(slotNumber);
        this.occupied.delete(slotNumber);
        this.regToSlot.delete(car.registrationNo);
        const set = this.colorToSlots.get(car.color);
        if (set) {
            set.delete(slotNumber);
            if (set.size === 0)
                this.colorToSlots.delete(car.color);
        }
        this.available.insert(slotNumber);
        return { freed_slot_number: slotNumber };
    }
    clearByRegistration(regNo) {
        const slot = this.regToSlot.get(regNo);
        if (!slot)
            throw new common_1.NotFoundException('Car with given registration number not found');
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
    getRegistrationNumbersByColor(color) {
        const set = this.colorToSlots.get(color);
        if (!set)
            return [];
        const regs = [];
        for (const slot of Array.from(set).sort((a, b) => a - b)) {
            const car = this.occupied.get(slot);
            if (car)
                regs.push(car.registrationNo);
        }
        return regs;
    }
    getSlotNumbersByColor(color) {
        const set = this.colorToSlots.get(color);
        if (!set)
            return [];
        return Array.from(set).sort((a, b) => a - b);
    }
    getSlotNumberByRegistration(regNo) {
        const slot = this.regToSlot.get(regNo);
        if (!slot)
            throw new common_1.NotFoundException('Car with given registration number not found');
        return { slot_number: slot };
    }
};
exports.ParkingService = ParkingService;
exports.ParkingService = ParkingService = __decorate([
    (0, common_1.Injectable)()
], ParkingService);
//# sourceMappingURL=parking.service.js.map