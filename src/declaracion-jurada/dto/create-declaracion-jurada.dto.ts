import { IsArray, IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateActividadAdministrativaDto, CreateActividadDocenteDto, CreateActividadExtraUniversitariaDto, CreatePsgProfesionalJubiladoDto } from './index';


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

    @Min(0, { message: 'La sumatoria total no puede ser negativa.' })
    sumatoriaTotal: number;

    @IsDateString({}, { message: 'La fecha de declaración debe tener formato ISO (YYYY-MM-DDTHH:mm:ss)' })
    fechaDeclaracion: string;

    @IsEnum(EstadoFormulario, { message: 'El estado debe ser ANULADO, ASIGNADO, REGISTRADO o PRELLENADO.' })
    estado: EstadoFormulario;

    // TODO: Relaciones usando los DTOs que ya creamos

    @IsOptional()
    @IsArray({ message: 'La actividad docente debe ser un array.' })
    @ValidateNested({ message: 'Elementos de actividad docente inválidos.' })
    @Type(() => CreateActividadDocenteDto)
    actividadesDocentes: CreateActividadDocenteDto[];

    @IsOptional()
    @IsArray({ message: 'La actividad extra universitaria debe ser un array.' })
    @ValidateNested({ message: 'Elementos de actividad extra universitaria inválidos.' })
    @Type(() => CreateActividadExtraUniversitariaDto)
    actividadesExtra: CreateActividadExtraUniversitariaDto[];

    @IsOptional()
    @IsArray({ message: 'La actividad administrativa debe ser un array.' })
    @ValidateNested({ message: 'Elementos de actividad administrativa inválidos.' })
    @Type(() => CreateActividadAdministrativaDto)
    actividadesAdministrativa: CreateActividadAdministrativaDto[];

    @IsOptional()
    @IsArray({ message: 'Los profesionales jubilados deben ser un array.' })
    @ValidateNested({ message: 'Elementos de profesionales jubilados inválidos.' })
    @Type(() => CreatePsgProfesionalJubiladoDto)
    profesionalesJubilados: CreatePsgProfesionalJubiladoDto[];

    // Inserta id existentes
    @IsOptional()
    @IsArray({ message: 'El ID de actividadesDocentesId debe ser un número.' })
    actividadesDocentesId: number[]

    @IsOptional()
    @IsArray({ message: 'El ID de actividadesExtraId debe ser un número.' })
    actividadesExtraId: number[]

    @IsOptional()
    @IsArray({ message: 'El ID de actividadesAdministrativaId debe ser un número.' })
    actividadesAdministrativaId: number[]

    @IsOptional()
    @IsArray({ message: 'El ID de profesionalesJubiladosId debe ser un número.' })
    profesionalesJubiladosId: number[]

    // // Inserta id existentes de los horarios
    // @IsOptional()
    // @IsArray({ message: 'El ID de horariosActividadesDocentesId debe ser un número.' })
    // horariosActividadesDocentesId: number[]

    // @IsOptional()
    // @IsArray({ message: 'El ID de horariosActividadesExtraId debe ser un número.' })
    // horariosActividadesExtraId: number[]

    // @IsOptional()
    // @IsArray({ message: 'El ID de horariosActividadesAdministrativaId debe ser un número.' })
    // horariosActividadesAdministrativaId: number[]
}
