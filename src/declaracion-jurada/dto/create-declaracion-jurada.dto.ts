import { IsArray, IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateActividadAdministrativaDto, CreateActividadDocenteDto, CreateActividadExtraUniversitariaDto, CreatePsgProfesionalJubiladoDto } from './index';
import { CreateActividadDocenteAnteriorNuevoDto } from './create-actividad-docente.dto';
import { CreateActividadExtraAnteriorNuevoDto } from './create-actividad-extra-universitaria.dto';
import { CreateActividadJubiladoAnteriorNuevoDto } from './create-profesional-jubilado.dto';
import { CreateActividadAdministrativaAnteriorNuevoDto } from './create-actividad-administrativa-publica-privado.dto';


export enum EstadoFormulario {
    ANULADO = 'ANULADO',
    ASIGNADO = 'ASIGNADO',
    REGISTRADO = 'REGISTRADO',
    PRELLENADO = 'PRELLENADO'
}

export class CreateFormularioDto {
    @IsOptional()
    numeroDeclaracion: number;

    @IsNotEmpty({ message: 'El mes de declaración es obligatorio.' })
    mesDeclaracion: string;

    @IsNumber({}, { message: 'El ID de gestión debe ser un número.' })
    idGestion: number;

    @IsNumber({}, { message: 'El ID de persona debe ser un número.' })
    idPersona: number;

    @IsOptional()
    sumatoriaTotal: number;

    @IsDateString({}, { message: 'La fecha de declaración debe tener formato ISO (YYYY-MM-DDTHH:mm:ss)' })
    fechaDeclaracion: string;

    @IsOptional()
    @IsEnum(EstadoFormulario, { message: 'El estado debe ser ANULADO, ASIGNADO, REGISTRADO o PRELLENADO.' })
    estado?: EstadoFormulario = EstadoFormulario.PRELLENADO;

    // TODO: Relaciones usando los DTOs que ya creamos
    @IsOptional()
    actividadesDocentes: CreateActividadDocenteAnteriorNuevoDto;

    @IsOptional()
    actividadesExtra: CreateActividadExtraAnteriorNuevoDto;

    @IsOptional()
    actividadesAdministrativa: CreateActividadAdministrativaAnteriorNuevoDto;

    @IsOptional()
    profesionalesJubilados: CreateActividadJubiladoAnteriorNuevoDto;
}
