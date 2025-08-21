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
    @IsString({ message: 'La carga horaria debe ser texto.' })
    cargaHoraria?: string;

    @IsOptional()
    @IsString({ message: 'Los días de actividad deben ser texto.' })
    dias?: string;

    @IsOptional()
    @IsString({ message: 'Las horas/horarios deben ser texto.' })
    horasHorarios?: string;

    @IsOptional()
    @IsNumber({}, { message: 'El total ganado (Bs) debe ser un número.' })
    totalGanadoBs?: number;
}

class ActividadDocenteAdministrativaItemDto {
    @ValidateNested({ message: 'Datos de actividad docente/administrativa inválidos.' })
    @Type(() => ActividadDocenteAdministrativaDataDto)
    data: ActividadDocenteAdministrativaDataDto;

    @IsOptional()
    @IsNumberString({}, { message: 'Debe ser un número en formato texto.' })
    bonoDeAntiguedad?: string;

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
    @IsString({ message: 'Los días laborales deben ser texto.' })
    diasLaborales?: string;

    @IsOptional()
    @IsString({ message: 'La carga horaria debe ser texto.' })
    tiempoCompletoCargaHoraria?: string;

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
    @IsString({ message: 'Los días y horario de funciones deben ser texto.' })
    diasHorarioFunciones?: string;

    @IsOptional()
    @IsString({ message: 'La carga horaria debe ser texto.' })
    cargaHoraria?: string;

    @IsOptional()
    @IsNumberString({}, { message: 'El total ganado debe ser un número en formato texto.' })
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
    @IsNumberString({}, { message: 'El monto titular debe ser un número en formato texto.' })
    montoTitular?: string;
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

class FormularioMetaDto {
    @IsString({ message: 'El campo formulario debe ser texto.' })
    @IsNotEmpty({ message: 'El campo formulario es obligatorio.' })
    formulario: string;

    @IsEmail({}, { message: 'El usuario debe ser un email válido.' })
    @IsNotEmpty({ message: 'El usuario es obligatorio.' })
    usuario: string;

    @IsDateString({}, { message: 'La fecha del formulario debe ser una cadena de fecha válida (ej. YYYY-MM-DDTHH:mm:ss.sssZ).' })
    @IsNotEmpty({ message: 'La fecha del formulario es obligatoria.' })
    fecha: string;
}

export class CreateDeclaracionJuradaDto {
    @ValidateNested({ message: 'Datos personales inválidos.' })
    @Type(() => DatosPersonalesDto)
    datosPersonales: DatosPersonalesDto;

    @IsArray({ message: 'La actividad docente administrativa debe ser un array.' })
    @ValidateNested({ each: true, message: 'Elementos de actividad docente administrativa inválidos.' })
    @Type(() => ActividadDocenteAdministrativaItemDto)
    actividadDocenteAdministrativa: ActividadDocenteAdministrativaItemDto[];

    @IsArray({ message: 'La actividad extra universitaria debe ser un array.' })
    @ValidateNested({ each: true, message: 'Elementos de actividad extra universitaria inválidos.' })
    @Type(() => ActividadExtraUniversitariaItemDto)
    actividadExtraUniversitaria: ActividadExtraUniversitariaItemDto[];

    @IsArray({ message: 'La actividad administrativa debe ser un array.' })
    @ValidateNested({ each: true, message: 'Elementos de actividad administrativa inválidos.' })
    @Type(() => ActividadAdministrativaItemDto)
    actividadAdministrativa: ActividadAdministrativaItemDto[];

    @IsArray({ message: 'Los profesionales jubilados deben ser un array.' })
    @ValidateNested({ each: true, message: 'Elementos de profesional jubilado inválidos.' })
    @Type(() => ProfesionalJubiladoItemDto)
    profesionalJubilado: ProfesionalJubiladoItemDto[];

    @IsArray({ message: 'Otra información debe ser un array.' })
    @ValidateNested({ each: true, message: 'Elementos de otra información inválidos.' })
    @Type(() => OtraInformacionItemDto)
    otraInformacion: OtraInformacionItemDto[];

    @IsArray({ message: 'Otra información debe ser un array.' })
    @ValidateNested({ each: true, message: 'Elementos de otra información inválidos.' })
    @Type(() => CompatibilidadSumatoriaItemDto)
    CompatibilidadSumatoria: CompatibilidadSumatoriaItemDto[];

    @ValidateNested({ message: 'Datos del formulario inválidos.' })
    @Type(() => FormularioMetaDto)
    formulario: FormularioMetaDto;
}
