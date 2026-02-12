import {
    IsArray,
    IsDateString,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsPositive,
    IsString,
    Min,
    ValidateNested
} from 'class-validator';
import { CreateHorarioDto } from './create-horario.dto';
import { Type } from 'class-transformer';

export class CreateActividadAdministrativaDto {

    @IsString({ message: 'El nombre de la institución debe ser texto' })
    @IsNotEmpty({ message: 'El nombre de la institución es obligatorio' })
    nombreInstitucion: string;

    @IsString({ message: 'El nivel del cargo ocupacional debe ser texto' })
    @IsNotEmpty({ message: 'El nivel del cargo ocupacional es obligatorio' })
    nivelCargoOcupacional: string;

    @IsString({ message: 'El tipo de actividad pública o privada debe ser texto' })
    @IsNotEmpty({ message: 'La actividad pública o privada es obligatoria' })
    actividadPublicaPrivada: string;

    @IsDateString({}, { message: 'La fecha de inicio debe tener formato ISO (YYYY-MM-DD)' })
    fechaInicio: string;

    @IsDateString({}, { message: 'La fecha de fin debe tener formato ISO (YYYY-MM-DD)' })
    fechaFin: string;

    @IsNumber({}, { message: 'La carga horaria debe ser un número' })
    @IsPositive({ message: 'La carga horaria debe ser mayor a 0' })
    cargaHoraria: number;

    @IsNumber({}, { message: 'El total ganado debe ser un número' })
    @Min(0, { message: 'El total ganado no puede ser negativo' })
    totalGanado: number;

    @IsArray({ message: 'Debe enviar un arreglo de horarios' })
    @ValidateNested({ message: 'Elementos inválidos.' })
    @Type(() => CreateHorarioDto)
    horarios: CreateHorarioDto[];
}

export class CreateActividadAdministrativaAnteriorNuevoDto {

    @IsOptional()
    @IsArray({ message: 'El ID de actividadesAdministrativaId debe ser un número.' })
    anterior: number[]

    @IsOptional()
    @IsArray({ message: 'La actividad administrativa debe ser un array.' })
    @ValidateNested({ message: 'Elementos de actividad administrativa inválidos.' })
    @Type(() => CreateActividadAdministrativaDto)
    nuevo: CreateActividadAdministrativaDto[];
}
