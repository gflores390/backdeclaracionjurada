import { Type } from "class-transformer";
import { IsArray, IsDateString, IsEmail, IsNotEmpty, IsNumber, IsNumberString, IsOptional, IsString, Length, ValidateNested } from "class-validator";


class DocumentoIdentidadDto {
    @IsNumber({}, { message: 'El id_api debe ser un número.' })
    id_api: number;

    @IsString({ message: 'El tipo de documento debe ser texto.' })
    @IsNotEmpty({ message: 'El tipo de documento es obligatorio.' })
    tipo: string;

    @IsString({ message: 'El número de documento debe ser texto.' })
    @IsNotEmpty({ message: 'El número de documento es obligatorio.' })
    numero: string;

    @IsOptional()
    @IsString({ message: 'El campo expedido debe ser texto.' })
    expedido?: string;
}

class DireccionDto {

    @IsOptional()
    @IsString({ message: 'La zona debe ser texto.' })
    zona?: string;

    @IsOptional()
    @IsString({ message: 'La urbanización debe ser texto.' })
    urbanizacion?: string;

    @IsOptional()
    @IsString({ message: 'La avenida es obligatoria.' })
    avenida?: string;

    @IsOptional()
    @IsString({ message: 'La calle es obligatoria.' })
    calle?: string;

    @IsOptional()
    @IsString({ message: 'El número de domicilio debe ser texto.' })
    numeroDomicilio?: string;
}

class DatosPersonalesDto {
    @ValidateNested({ message: 'Datos de documento de identidad inválidos.' })
    @Type(() => DocumentoIdentidadDto)
    documentoIdentidad: DocumentoIdentidadDto;

    @IsString({ message: 'El nombre debe ser texto.' })
    @IsNotEmpty({ message: 'El nombre es obligatorio.' })
    nombres: string;

    @IsOptional()
    @IsString({ message: 'El apellido paterno es obligatorio.' })
    paterno?: string;

    @IsOptional()
    @IsString({ message: 'El apellido materno debe ser texto.' })
    materno?: string;

    @IsOptional()
    @IsString({ message: 'El apellido de casada debe ser texto.' })
    apellidoCasada?: string;

    @IsDateString({}, { message: 'La fecha de nacimiento debe ser una cadena de fecha válida (ej. YYYY-MM-DD).' })
    @IsNotEmpty({ message: 'La fecha de nacimiento es obligatoria.' })
    fechaNacimiento: string;

    // @ValidateNested({ message: 'Datos de dirección inválidos.' })
    // @Type(() => DireccionDto)
    // direccion: DireccionDto;

    @IsOptional()
    @IsString({ message: 'La dirección debe ser texto.' })
    direccion?: string;

    @IsOptional()
    @IsString({ message: 'El teléfono de domicilio debe ser texto.' })
    telefonoDomicilio?: string;


    @IsNotEmpty({ message: 'El número de celular es obligatorio.' })
    @Length(8, 8, { message: 'El número de celular debe tener exactamente 8 dígitos.' })
    celular: string;

    @IsEmail({}, { message: 'El correo electrónico debe ser un email válido.' })
    @IsNotEmpty({ message: 'El correo electrónico es obligatorio.' })
    correoElectronico: string;
}

export class HorariosDto {
    @IsOptional()
    @IsString({ message: 'El día debe ser texto.' })
    dia?: string;

    @IsOptional()
    @IsString({ message: 'La hora de inicio debe ser texto.' })
    inicio?: string;

    @IsOptional()
    @IsString({ message: 'La hora de fin debe ser texto.' })
    fin?: string;

    @IsOptional()
    @IsNumber({}, { message: 'El orden debe ser numero.' })
    orden?: number;
}

class ActividadDocenteDto {

    @IsOptional()
    @IsString({ message: 'La dependencia/decanatura/área debe ser texto.' })
    dependenciaDecanaturaArea?: string;

    @IsOptional()
    @IsString({ message: 'La carrera/instituto debe ser texto.' })
    carreraInstituto?: string;

    @IsOptional()
    @IsString({ message: 'La materia/cargo debe ser texto.' })
    materiaSigla?: string;

    @IsOptional()
    @IsString({ message: 'La categoría docente/administrativo debe ser texto.' })
    categoriaDocente?: string;

    @IsOptional()
    @IsString({ message: 'El cargo debe ser texto.' })
    cargo?: string;

    @IsOptional()
    @IsNumber({}, { message: 'La carga horaria debe ser un número.' })
    cargaHoraria?: number;

    @IsOptional()
    @IsArray({ message: 'Los horarios deben ser un array.' })
    horarios?: HorariosDto[];

    @IsOptional()
    @IsNumber({}, { message: 'El total ganado (Bs) debe ser un número.' })
    totalGanadoBs?: number;

    @IsOptional()
    @IsDateString({}, { message: 'La fecha de inicio debe ser una cadena de fecha válida.' })
    fechaInicio?: string;

    @IsOptional()
    @IsDateString({}, { message: 'La fecha de fin debe ser una cadena de fecha válida.' })
    fechaFin?: string;
}

class ActividadExtraUniversitariaDto {

    @IsOptional()
    @IsString({ message: 'El nombre de la institución debe ser texto.' })
    nombreInstitucion?: string;

    @IsOptional()
    @IsString({ message: 'El nivel/cargo ocupacional debe ser texto.' })
    nivelCargoOcupacional?: string;

    @IsOptional()
    @IsString({ message: 'La actividad pública/privada debe ser texto.' })
    actividadPublicaPrivada?: string;

    @IsOptional()
    @IsArray({ message: 'Los horarios deben ser un array.' })
    horarios?: HorariosDto[];

    @IsOptional()
    @IsNumber({}, { message: 'La carga horaria debe ser un número.' })
    cargaHoraria?: number;

    @IsOptional()
    @IsNumber({}, { message: 'El total ganado debe ser un número en formato texto.' })
    totalGanado?: number;

    @IsOptional()
    @IsDateString({}, { message: 'La fecha de inicio debe ser una cadena de fecha válida.' })
    fechaInicio?: string;

    @IsOptional()
    @IsDateString({}, { message: 'La fecha de fin debe ser una cadena de fecha válida.' })
    fechaFin?: string;
}

class ActividadAdministrativaDto {
    @IsOptional()
    @IsString({ message: 'El nombre de la institución debe ser texto.' })
    nombreInstitucion?: string;

    @IsOptional()
    @IsString({ message: 'El nivel/cargo ocupacional debe ser texto.' })
    nivelCargoOcupacional?: string;

    @IsOptional()
    @IsString({ message: 'La actividad pública/privada debe ser texto.' })
    actividadPublicaPrivada?: string;

    @IsOptional()
    @IsString({ message: 'La modalidad de contrato debe ser texto.' })
    modalidadContrato?: string;

    @IsOptional()
    @IsArray({ message: 'Los horarios deben ser un array.' })
    horarios?: HorariosDto[];

    @IsOptional()
    @IsNumber({}, { message: 'La carga horaria debe ser un número.' })
    cargaHoraria?: number;

    @IsOptional()
    @IsNumber({}, { message: 'El total ganado debe ser un número en formato texto.' })
    totalGanado?: number;

    @IsOptional()
    @IsDateString({}, { message: 'La fecha de inicio debe ser una cadena de fecha válida.' })
    fechaInicio?: string;

    @IsOptional()
    @IsDateString({}, { message: 'La fecha de fin debe ser una cadena de fecha válida.' })
    fechaFin?: string;
}
class ProfesionalJubiladoDto {
    @IsOptional()
    @IsString({ message: 'El nombre de la institución debe ser texto.' })
    nombreInstitucion?: string;

    @IsOptional()
    @IsString({ message: 'El nivel/cargo debe ser texto.' })
    nivelCargo?: string;

    @IsOptional()
    @IsDateString({}, { message: 'La fecha de jubilación debe ser una cadena de fecha válida (ej. YYYY-MM-DDTHH:mm:ss.sssZ).' })
    fechaDeJubilacion?: string; // Se espera formato ISO 8601

    @IsOptional()
    @IsNumber({}, { message: 'El monto titular debe ser un número en formato texto.' })
    montoTitular?: number;
}

class OtraInformacionDto {
    @IsOptional()
    @IsString({ message: 'La descripción de adecuación salarial debe ser texto.' })
    descripcionAdecuacion?: string;

    @IsOptional()
    @IsString({ message: 'La institución debe ser texto.' })
    institucion?: string;

    @IsOptional()
    @IsString({ message: 'El documento de respaldo debe ser texto.' })
    documentoRespaldo?: string;

    @IsOptional()
    @IsNumber({}, { message: 'El monto de descuento debe ser un número.' })
    montoDescuento?: number;

    @IsOptional()
    @IsDateString({}, { message: 'La fecha de inicio debe ser una cadena de fecha válida.' })
    fechaInicio?: string;

    @IsOptional()
    @IsDateString({}, { message: 'La fecha de fin debe ser una cadena de fecha válida.' })
    fechaFin?: string;
}

class CompatibilidadSumatoriaDto {
    @IsOptional()
    @IsString({ message: 'La compatibilidad de horario debe ser texto.' })
    compatibilidadHorario?: string;

    @IsOptional()
    @IsString({ message: 'La compatibilidad de carga horaria debe ser un número en formato texto.' })
    compatibilidadCargaHorario?: string;

    @IsOptional()
    @IsString({ message: 'La institución debe ser texto.' })
    compatibilidadSalarial?: string;

    @IsOptional()
    @IsNumber({}, { message: 'La sumatoria total debe ser un número en formato texto.' })
    sumatoriaTotal?: number;
}

class DatosFormularioDeclaracionDto {
    @IsOptional()
    @IsDateString({}, { message: 'La fecha de declaración debe ser una cadena de fecha válida (ej. YYYY-MM-DDTHH:mm:ss.sssZ).' })
    fechaDeclarada?: Date;
    @IsOptional()
    @IsNumber({}, { message: 'La remuneración del sector debe ser un número en formato number' })
    remuneracionSector?: number;
}


export class CreateDeclaracionJuradaDto {
    @ValidateNested({ message: 'Datos personales inválidos.' })
    @Type(() => DatosPersonalesDto)
    datosPersonales: DatosPersonalesDto;

    @IsArray({ message: 'La actividad docente administrativa debe ser un array.' })
    @ValidateNested({ message: 'Elementos de actividad docente inválidos.' })
    @Type(() => ActividadDocenteDto)
    actividadDocente: ActividadDocenteDto[];

    @IsArray({ message: 'La actividad extra universitaria debe ser un array.' })
    @ValidateNested({ message: 'Elementos de actividad extra universitaria inválidos.' })
    @Type(() => ActividadExtraUniversitariaDto)
    actividadExtraUniversitaria: ActividadExtraUniversitariaDto[];

    @IsArray({ message: 'La actividad administrativa debe ser un array.' })
    @ValidateNested({ message: 'Elementos de actividad administrativa inválidos.' })
    @Type(() => ActividadAdministrativaDto)
    actividadAdministrativa: ActividadAdministrativaDto[];

    @IsArray({ message: 'Los profesionales jubilados deben ser un array.' })
    @ValidateNested({ message: 'Elementos de profesional jubilado inválidos.' })
    @Type(() => ProfesionalJubiladoDto)
    profesionalJubilado: ProfesionalJubiladoDto[];

    @IsArray({ message: 'Otra información debe ser un array.' })
    @ValidateNested({ message: 'Elementos de otra información inválidos.' })
    @Type(() => OtraInformacionDto)
    otraInformacion: OtraInformacionDto[];

    @ValidateNested({ message: 'Elementos de compatibilidad inválidos.' })
    @Type(() => CompatibilidadSumatoriaDto)
    compatibilidadSumatoria: CompatibilidadSumatoriaDto;

    @ValidateNested({ message: 'Datos de formulario inválidos.' })
    @Type(() => DatosFormularioDeclaracionDto)
    datosFormulario: DatosFormularioDeclaracionDto;

}
