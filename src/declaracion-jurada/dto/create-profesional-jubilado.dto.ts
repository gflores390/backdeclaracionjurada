import { Type } from 'class-transformer';
import {
    IsArray,
    IsDateString,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    Min,
    ValidateNested,
} from 'class-validator';

export class CreatePsgProfesionalJubiladoDto {

    @IsString({ message: 'El nombre de la institución debe ser texto' })
    @IsNotEmpty({ message: 'El nombre de la institución es obligatorio' })
    nombreInstitucion: string;

    @IsString({ message: 'El nivel del cargo ocupacional debe ser texto' })
    @IsNotEmpty({ message: 'El nivel del cargo ocupacional es obligatorio' })
    nivelCargoOcupacional: string;

    @IsDateString({}, { message: 'La fecha de jubilación debe tener formato ISO (YYYY-MM-DD)' })
    @IsNotEmpty({ message: 'La fecha de jubilación es obligatoria' })
    fechaJubilacion: string;

    @IsNumber({}, { message: 'El monto titular debe ser un número' })
    @Min(0, { message: 'El monto titular no puede ser negativo' })
    montoTitular: number;

}

export class CreateActividadJubiladoAnteriorNuevoDto {

    @IsOptional()
    @IsArray({ message: 'El ID de profesionalesJubiladosId debe ser un número.' })
    anterior: number[]

    @IsOptional()
    @IsArray({ message: 'Los profesionales jubilados deben ser un array.' })
    @ValidateNested({ message: 'Elementos de profesionales jubilados inválidos.' })
    @Type(() => CreatePsgProfesionalJubiladoDto)
    nuevo: CreatePsgProfesionalJubiladoDto[];
}
