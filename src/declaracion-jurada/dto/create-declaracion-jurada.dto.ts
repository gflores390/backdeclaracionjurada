import { Type } from "class-transformer";
import { IsArray, IsDateString, IsEmail, IsNotEmpty, IsNumber, IsNumberString, IsOptional, IsString, Length, ValidateNested } from "class-validator";


class DocumentoIdentidadDto {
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

    @ValidateNested({ message: 'Datos de dirección inválidos.' })
    @Type(() => DireccionDto)
    direccion: DireccionDto;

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

class ActividadDocenteAdministrativaDataDto {

    @IsOptional()
    @IsString({ message: 'La dependencia/decanatura/área debe ser texto.' })
    dependenciaDecanaturaArea?: string;

    @IsOptional()
    @IsString({ message: 'La carrera/instituto debe ser texto.' })
    carreraInstituto?: string;

    @IsOptional()
    @IsString({ message: 'La materia/cargo debe ser texto.' })
    materiaCargo?: string;

    @IsOptional()
    @IsString({ message: 'La categoría docente/administrativo debe ser texto.' })
    categoriaDocenteAdministrativo?: string;

    @IsOptional()
    @IsNumber({}, { message: 'La carga horaria debe ser un número.' })
    cargaHoraria?: number;

    @IsOptional()
    @IsArray({ message: 'Los horarios deben ser un array.' })
    horarios?: HorariosDto[];

    @IsOptional()
    @IsNumber({}, { message: 'El total ganado (Bs) debe ser un número.' })
    totalGanadoBs?: number;
}

class ActividadDocenteAdministrativaItemDto {
    @IsArray({ message: 'Otra información debe ser un array.' })
    @ValidateNested({ message: 'Datos de actividad docente/administrativa inválidos.' })
    @Type(() => ActividadDocenteAdministrativaDataDto)
    data?: ActividadDocenteAdministrativaDataDto[];

    @IsOptional()
    @IsNumber({}, { message: 'Debe ser un número en formato texto.' })
    bonoDeAntiguedad?: number;

    @IsOptional()
    @IsNumber({}, { message: 'El total ganado total (Bs) debe ser un número.' })
    totalGanadoTotalBs?: number;
}

class ActividadExtraUniversitariaItemDto {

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
    @IsNumber({}, { message: 'La carga horaria debe ser un número.' })
    tiempoCompletoCargaHoraria?: number;

    @IsOptional()
    @IsArray({ message: 'Los horarios deben ser un array.' })
    horarios?: HorariosDto[];

    @IsOptional()
    @IsNumber({}, { message: 'El total ganado debe ser un número en formato texto.' })
    totalGanado?: number;
}

class ActividadAdministrativaItemDto {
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
    @IsNumber({}, { message: 'La carga horaria debe ser un número.' })
    cargaHoraria?: number;

    @IsOptional()
    @IsArray({ message: 'Los horarios deben ser un array.' })
    horarios?: HorariosDto[];

    @IsOptional()
    @IsNumber({}, { message: 'El total ganado debe ser un número en formato texto.' })
    totalGanado?: number;
}
class ProfesionalJubiladoItemDto {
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

class OtraInformacionItemDto {
    @IsOptional()
    @IsString({ message: 'La descripción de adecuación salarial debe ser texto.' })
    descripcionAdecuacionSalarial?: string;

    @IsOptional()
    @IsString({ message: 'La institución debe ser texto.' })
    institucion?: string;

    @IsOptional()
    @IsString({ message: 'El documento de respaldo debe ser texto.' })
    documentoRespaldo?: string;

    @IsOptional()
    @IsNumber({}, { message: 'El monto de descuento debe ser un número.' })
    montoDescuento?: number;
}

class CompatibilidadSumatoriaItemDto {
    @IsOptional()
    @IsString({ message: 'La compatibilidad de horario debe ser texto.' })
    CompatibilidadHorario?: string;

    @IsOptional()
    @IsString({ message: 'La compatibilidad de carga horaria debe ser un número en formato texto.' })
    CompatibilidadCargaHorario?: string;

    @IsOptional()
    @IsString({ message: 'La institución debe ser texto.' })
    CompatibilidadSalarial?: string;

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

    @ValidateNested({ message: 'Elementos de actividad docente administrativa inválidos.' })
    @Type(() => ActividadDocenteAdministrativaItemDto)
    actividadDocenteAdministrativa: ActividadDocenteAdministrativaItemDto;

    @IsArray({ message: 'La actividad extra universitaria debe ser un array.' })
    @ValidateNested({ message: 'Elementos de actividad extra universitaria inválidos.' })
    @Type(() => ActividadExtraUniversitariaItemDto)
    actividadExtraUniversitaria: ActividadExtraUniversitariaItemDto[];

    @IsArray({ message: 'La actividad administrativa debe ser un array.' })
    @ValidateNested({ message: 'Elementos de actividad administrativa inválidos.' })
    @Type(() => ActividadAdministrativaItemDto)
    actividadAdministrativa: ActividadAdministrativaItemDto[];

    @IsArray({ message: 'Los profesionales jubilados deben ser un array.' })
    @ValidateNested({ message: 'Elementos de profesional jubilado inválidos.' })
    @Type(() => ProfesionalJubiladoItemDto)
    profesionalJubilado: ProfesionalJubiladoItemDto[];

    @IsArray({ message: 'Otra información debe ser un array.' })
    @ValidateNested({ message: 'Elementos de otra información inválidos.' })
    @Type(() => OtraInformacionItemDto)
    otraInformacion: OtraInformacionItemDto[];

    @ValidateNested({ message: 'Elementos de compatibilidad inválidos.' })
    @Type(() => CompatibilidadSumatoriaItemDto)
    compatibilidadSumatoria: CompatibilidadSumatoriaItemDto;

    @ValidateNested({ message: 'Datos de formulario inválidos.' })
    @Type(() => DatosFormularioDeclaracionDto)
    datosFormulario: DatosFormularioDeclaracionDto;

}
