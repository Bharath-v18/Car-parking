import { IsInt, Min } from 'class-validator';

export class ExpandParkingDto {
    @IsInt()
    @Min(1)
    increment_slot: number;
}
