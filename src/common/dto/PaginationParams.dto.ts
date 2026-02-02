import { Transform, Type } from "class-transformer";
import { IsNumber, IsOptional, IsPositive, IsString, Min } from "class-validator";

export class PaginationDto {
    @IsOptional()
    @IsNumber()
    @Min(1)
    @IsPositive()
    @Type(() => Number)
    @Transform(({ value }) => value ? Number(value) : 10)
    limit?: number;

    @IsOptional()
    @IsNumber()
    @Min(1)
    @IsPositive()
    @Type(() => Number)
    @Transform(({ value }) => value ? Number(value) : 1)
    page?: number;

    @IsOptional()
    @IsString()
    @Type(() => String)
    @Transform(({ value }) => value?.trim().toUpperCase())
    search?: string;
}