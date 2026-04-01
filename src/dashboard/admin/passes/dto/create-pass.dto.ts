import { IsString, IsNumber, IsArray, IsBoolean, IsOptional, IsEnum } from 'class-validator';

export class CreatePassDto {
    @IsString()
    name: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsNumber()
    price: number;

    @IsNumber()
    quantity: number;

    @IsString()
    type: string; // 'visitor' or 'business'

    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    features?: string[];

    @IsBoolean()
    @IsOptional()
    isPopular?: boolean;

    @IsString()
    eventId: string;
}

export class UpdatePassDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsNumber()
    @IsOptional()
    price?: number;

    @IsNumber()
    @IsOptional()
    quantity?: number;

    @IsString()
    @IsOptional()
    type?: string;

    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    features?: string[];

    @IsBoolean()
    @IsOptional()
    isPopular?: boolean;
}
