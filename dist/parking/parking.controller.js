"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParkingController = void 0;
const common_1 = require("@nestjs/common");
const parking_service_1 = require("./parking.service");
const create_parking_dto_1 = require("./dto/create-parking.dto");
const expand_parking_dto_1 = require("./dto/expand-parking.dto");
const park_car_dto_1 = require("./dto/park-car.dto");
const clear_dto_1 = require("./dto/clear.dto");
let ParkingController = class ParkingController {
    constructor(parkingService) {
        this.parkingService = parkingService;
    }
    createParking(body) {
        return this.parkingService.createParkingLot(body.no_of_slot);
    }
    expandParking(body) {
        return this.parkingService.expandParkingLot(body.increment_slot);
    }
    park(body) {
        return this.parkingService.parkCar(body.car_reg_no, body.car_color);
    }
    clear(body) {
        if (body.slot_number)
            return this.parkingService.clearBySlot(body.slot_number);
        if (body.car_registration_no)
            return this.parkingService.clearByRegistration(body.car_registration_no);
        throw new Error('Please provide slot_number or car_registration_no');
    }
    status() {
        return this.parkingService.getStatus();
    }
    registrationNumbers(color) {
        return this.parkingService.getRegistrationNumbersByColor(color);
    }
    slotNumbersByColor(color) {
        return this.parkingService.getSlotNumbersByColor(color);
    }
    slotNumberByRegistration(registration_no) {
        return this.parkingService.getSlotNumberByRegistration(registration_no);
    }
};
exports.ParkingController = ParkingController;
__decorate([
    (0, common_1.Post)('parking_lot'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_parking_dto_1.CreateParkingDto]),
    __metadata("design:returntype", void 0)
], ParkingController.prototype, "createParking", null);
__decorate([
    (0, common_1.Patch)('parking_lot'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [expand_parking_dto_1.ExpandParkingDto]),
    __metadata("design:returntype", void 0)
], ParkingController.prototype, "expandParking", null);
__decorate([
    (0, common_1.Post)('park'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [park_car_dto_1.ParkCarDto]),
    __metadata("design:returntype", void 0)
], ParkingController.prototype, "park", null);
__decorate([
    (0, common_1.Post)('clear'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [clear_dto_1.ClearDto]),
    __metadata("design:returntype", void 0)
], ParkingController.prototype, "clear", null);
__decorate([
    (0, common_1.Get)('status'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ParkingController.prototype, "status", null);
__decorate([
    (0, common_1.Get)('registration_numbers/:color'),
    __param(0, (0, common_1.Param)('color')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ParkingController.prototype, "registrationNumbers", null);
__decorate([
    (0, common_1.Get)('slot_numbers/:color'),
    __param(0, (0, common_1.Param)('color')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ParkingController.prototype, "slotNumbersByColor", null);
__decorate([
    (0, common_1.Get)('slot_number/:registration_no'),
    __param(0, (0, common_1.Param)('registration_no')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ParkingController.prototype, "slotNumberByRegistration", null);
exports.ParkingController = ParkingController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [parking_service_1.ParkingService])
], ParkingController);
//# sourceMappingURL=parking.controller.js.map