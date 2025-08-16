import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class ClearDto {
    @IsOptional()
    @IsInt()
    @Min(1)
    slot_number?: number;

    @IsOptional()
    @IsString()
    car_registration_no?: string;
}
