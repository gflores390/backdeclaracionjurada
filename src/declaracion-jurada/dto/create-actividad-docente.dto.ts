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

export class CreateActividadDocenteDto {

    @IsString({ message: 'La dependencia o área debe ser texto' })
    @IsNotEmpty({ message: 'La dependencia o área es obligatoria' })
    dependenciaDecanaturaArea: string;

    @IsString({ message: 'La carrera o instituto debe ser texto' })
    @IsNotEmpty({ message: 'La carrera o instituto es obligatorio' })
    carreraInstituto: string;

    @IsString({ message: 'La materia sigla debe ser texto' })
    @IsNotEmpty({ message: 'La materia sigla es obligatoria' })
    materiaSigla: string;

    @IsString({ message: 'La categoría docente debe ser texto' })
    @IsNotEmpty({ message: 'La categoría docente es obligatoria' })
    categoriaDocente: string;

    @IsString({ message: 'El cargo debe ser texto' })
    @IsNotEmpty({ message: 'El cargo es obligatorio' })
    cargo: string;

    @IsNumber({}, { message: 'La carga horaria debe ser número' })
    @IsPositive({ message: 'La carga horaria debe ser mayor a 0' })
    cargaHoraria: number;

    @IsDateString({}, { message: 'La fecha inicio debe tener formato ISO (YYYY-MM-DD)' })
    fechaInicio: string;

    @IsDateString({}, { message: 'La fecha fin debe tener formato ISO (YYYY-MM-DD)' })
    fechaFin: string;

    @IsNumber({}, { message: 'El total ganado debe ser número' })
    @Min(0, { message: 'El total ganado no puede ser negativo' })
    totalGanado: number;

    @IsArray({ message: 'Debe enviar un arreglo de horarios' })
    @ValidateNested({ message: 'Elementos inválidos.' })
    @Type(() => CreateHorarioDto)
    horarios: CreateHorarioDto[];
}

export class CreateActividadDocenteAnteriorNuevoDto {

    @IsOptional()
    @IsArray({ message: 'El ID de actividadesDocentesId debe ser un número.' })
    anterior: number[]

    @IsOptional()
    @IsArray({ message: 'La actividad docente debe ser un array.' })
    @ValidateNested({ message: 'Elementos de actividad docente inválidos.' })
    @Type(() => CreateActividadDocenteDto)
    nuevo: CreateActividadDocenteDto[];
}
