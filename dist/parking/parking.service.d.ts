export declare class ParkingService {
    private totalSlots;
    private available;
    private occupied;
    private regToSlot;
    private colorToSlots;
    createParkingLot(noOfSlots: number): {
        total_slot: number;
    };
    expandParkingLot(increment: number): {
        total_slot: number;
    };
    parkCar(regNo: string, color: string): {
        allocated_slot_number: number;
    };
    clearBySlot(slotNumber: number): {
        freed_slot_number: number;
    };
    clearByRegistration(regNo: string): {
        freed_slot_number: number;
    };
    getStatus(): {
        slot_no: number;
        registration_no: string;
        color: string;
    }[];
    getRegistrationNumbersByColor(color: string): string[];
    getSlotNumbersByColor(color: string): number[];
    getSlotNumberByRegistration(regNo: string): {
        slot_number: number;
    };
}
