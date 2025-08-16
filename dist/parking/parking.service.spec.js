"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const parking_service_1 = require("./parking.service");
const common_1 = require("@nestjs/common");
describe('ParkingService (unit)', () => {
    let service;
    beforeEach(() => {
        service = new parking_service_1.ParkingService();
    });
    it('should initialize parking lot and park/clear cars', () => {
        expect(service.createParkingLot(3)).toEqual({ total_slot: 3 });
        expect(service.parkCar('KA-01-HH-1234', 'white').allocated_slot_number).toBe(1);
        expect(service.parkCar('KA-01-HH-9999', 'black').allocated_slot_number).toBe(2);
        const status = service.getStatus();
        expect(status.length).toBe(2);
        expect(service.getRegistrationNumbersByColor('white')).toEqual(['KA-01-HH-1234']);
        expect(service.getSlotNumbersByColor('black')).toEqual([2]);
        expect(service.clearByRegistration('KA-01-HH-1234')).toEqual({ freed_slot_number: 1 });
        expect(service.parkCar('MH-02-XY-2000', 'red').allocated_slot_number).toBe(1);
    });
    it('should throw if parking lot full', () => {
        service.createParkingLot(1);
        service.parkCar('A', 'c');
        expect(() => service.parkCar('B', 'c')).toThrow(common_1.BadRequestException);
    });
    it('should throw on clearing non-occupied slot', () => {
        service.createParkingLot(1);
        expect(() => service.clearBySlot(1)).toThrow(common_1.NotFoundException);
    });
});
//# sourceMappingURL=parking.service.spec.js.map