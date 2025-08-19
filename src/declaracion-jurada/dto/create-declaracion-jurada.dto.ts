import { Type } from "class-transformer";
import { IsArray, IsDateString, IsEmail, IsNotEmpty, IsNumberString, IsOptional, IsString, ValidateNested } from "class-validator";


class DocumentoIdentidadDto {
    @IsString({ message: 'El tipo de documento debe ser texto.' })
    @IsNotEmpty({ message: 'El tipo de documento es obligatorio.' })
    tipo: string;

    @IsString({ message: 'El número de documento debe ser texto.' })
    @IsNotEmpty({ message: 'El número de documento es obligatorio.' })
    numero: string;

    @IsString({ message: 'El campo expedido debe ser texto.' })
    @IsNotEmpty({ message: 'El campo expedido es obligatorio.' })
    expedido: string;
}

class DireccionDto {

    @IsOptional()
    @IsString({ message: 'La zona debe ser texto.' })
    zona: string;

    @IsOptional()
    @IsString({ message: 'La urbanización debe ser texto.' })
    urbanizacion?: string;

    @IsOptional()
    @IsString({ message: 'La avenida es obligatoria.' })
    avenida?: string;

    @IsOptional()
    @IsString({ message: 'La calle es obligatoria.' })
    calle: string;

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

    @IsString({ message: 'El apellido paterno debe ser texto.' })
    @IsNotEmpty({ message: 'El apellido paterno es obligatorio.' })
    paterno: string;

    @IsString({ message: 'El apellido materno debe ser texto.' })
    @IsNotEmpty({ message: 'El apellido materno es obligatorio.' })
    materno: string;

    @IsString({ message: 'El apellido de casada debe ser texto.' })
    @IsOptional()
    apellidoCasada: string;

    @IsDateString({}, { message: 'La fecha de nacimiento debe ser una cadena de fecha válida (ej. YYYY-MM-DD).' })
    @IsNotEmpty({ message: 'La fecha de nacimiento es obligatoria.' })
    fechaNacimiento: string;

    @ValidateNested({ message: 'Datos de dirección inválidos.' })
    @Type(() => DireccionDto)
    direccion: DireccionDto;

    @IsString({ message: 'El teléfono de domicilio debe ser texto.' })
    @IsOptional()
    telefonoDomicilio: string;

    @IsString({ message: 'El número de celular debe ser texto.' })
    @IsOptional()
    celular: string;

    @IsEmail({}, { message: 'El correo electrónico debe ser un email válido.' })
    @IsNotEmpty({ message: 'El correo electrónico es obligatorio.' })
    correoElectronico: string;
}

class ActividadDocenteAdministrativaDataDto {
    @IsString({ message: 'La dependencia/decanatura/área debe ser texto.' })
    @IsNotEmpty({ message: 'La dependencia/decanatura/área es obligatoria.' })
    dependenciaDecanaturaArea: string;

    @IsString({ message: 'La carrera/instituto debe ser texto.' })
    @IsNotEmpty({ message: 'La carrera/instituto es obligatorio.' })
    carreraInstituto: string;

    @IsString({ message: 'La materia/cargo debe ser texto.' })
    @IsNotEmpty({ message: 'La materia/cargo es obligatoria.' })
    materiaCargo: string;

    @IsString({ message: 'La categoría docente/administrativo debe ser texto.' })
    @IsNotEmpty({ message: 'La categoría docente/administrativo es obligatoria.' })
    categoriaDocenteAdministrativo: string;

    @IsString({ message: 'La carga horaria debe ser texto.' })
    @IsNotEmpty({ message: 'La carga horaria es obligatoria.' })
    cargaHoraria: string;

    @IsString({ message: 'Los días de actividad deben ser texto.' })
    @IsNotEmpty({ message: 'Los días de actividad son obligatorios.' })
    dias: string;

    @IsString({ message: 'Las horas/horarios deben ser texto.' })
    @IsNotEmpty({ message: 'Las horas/horarios son obligatorias.' })
    horasHorarios: string;

    @IsNumberString({}, { message: 'El total ganado (Bs) debe ser un número en formato texto.' })
    @IsNotEmpty({ message: 'El total ganado (Bs) es obligatorio.' })
    totalGanadoBs: string;
}

class ActividadDocenteAdministrativaItemDto {
    @ValidateNested({ message: 'Datos de actividad docente/administrativa inválidos.' })
    @Type(() => ActividadDocenteAdministrativaDataDto)
    data: ActividadDocenteAdministrativaDataDto;

    @IsOptional()
    @IsNumberString({}, { message: 'Debe ser un número en formato texto.' })
    bonoDeAntiguedad?: string;

    @IsNumberString({}, { message: 'El total ganado total (Bs) debe ser un número en formato texto.' })
    @IsNotEmpty({ message: 'El total ganado total es obligatorio.' })
    totalGanadoTotalBs: string;
}

class ActividadExtraUniversitariaItemDto {
    @IsString({ message: 'El nombre de la institución debe ser texto.' })
    @IsNotEmpty({ message: 'El nombre de la institución es obligatorio.' })
    nombreInstitucion: string;

    @IsOptional()
    nivelCargoOcupacional: string;

    @IsString({ message: 'La actividad pública/privada debe ser texto.' })
    @IsNotEmpty({ message: 'La actividad pública/privada es obligatoria.' })
    actividadPublicaPrivada: string;

    @IsString({ message: 'Los días laborales deben ser texto.' })
    @IsNotEmpty({ message: 'Los días laborales son obligatorios.' })
    diasLaborales: string;

    @IsString({ message: 'La carga horaria debe ser texto.' })
    @IsNotEmpty({ message: 'La carga horaria es obligatoria.' })
    tiempoCompletoCargaHoraria: string;

    @IsNumberString({}, { message: 'El total ganado debe ser un número en formato texto.' })
    @IsNotEmpty({ message: 'El total ganado es obligatorio.' })
    totalGanado: string;
}

class ActividadAdministrativaItemDto {
    @IsString({ message: 'El nombre de la institución debe ser texto.' })
    @IsNotEmpty({ message: 'El nombre de la institución es obligatorio.' })
    nombreInstitucion: string;

    @IsOptional()
    nivelCargoOcupacional: string;

    @IsString({ message: 'La actividad pública/privada debe ser texto.' })
    @IsNotEmpty({ message: 'La actividad pública/privada es obligatoria.' })
    actividadPublicaPrivada: string;

    @IsString({ message: 'La modalidad de contrato debe ser texto.' })
    @IsNotEmpty({ message: 'La modalidad de contrato es obligatoria.' })
    modalidadContrato: string;

    @IsString({ message: 'Los días y horario de funciones deben ser texto.' })
    @IsNotEmpty({ message: 'Los días y horario de funciones son obligatorios.' })
    diasHorarioFunciones: string;

    @IsString({ message: 'La carga horaria debe ser texto.' })
    @IsNotEmpty({ message: 'La carga horaria es obligatoria.' })
    cargaHoraria: string;

    @IsNumberString({}, { message: 'El total ganado debe ser un número en formato texto.' })
    @IsNotEmpty({ message: 'El total ganado es obligatorio.' })
    totalGanado: string;
}
class ProfesionalJubiladoItemDto {
    @IsString({ message: 'El nombre de la institución debe ser texto.' })
    @IsNotEmpty({ message: 'El nombre de la institución es obligatorio.' })
    nombreInstitucion: string;

    @IsString({ message: 'El nivel/cargo debe ser texto.' })
    @IsNotEmpty({ message: 'El nivel/cargo es obligatorio.' })
    nivelCargo: string;

    @IsDateString({}, { message: 'La fecha de jubilación debe ser una cadena de fecha válida (ej. YYYY-MM-DDTHH:mm:ss.sssZ).' })
    @IsNotEmpty({ message: 'La fecha de jubilación es obligatoria.' })
    fechaDeJubilacion: string; // Se espera formato ISO 8601

    @IsNumberString({}, { message: 'El monto titular debe ser un número en formato texto.' })
    @IsNotEmpty({ message: 'El monto titular es obligatorio.' })
    montoTitular: string;
}

class OtraInformacionItemDto {
    @IsString({ message: 'La descripción de adecuación salarial debe ser texto.' })
    @IsOptional()
    descripcionAdecuacionSalarial: string;

    @IsString({ message: 'La institución debe ser texto.' })
    @IsOptional()
    institucion: string;

    @IsString({ message: 'El documento de respaldo debe ser texto.' })
    @IsOptional()
    documentoRespaldo: string;

    @IsNumberString({}, { message: 'El monto de descuento debe ser un número en formato texto.' })
    @IsOptional()
    montoDescuento: string;
}

class CompatibilidadSumatoriaItemDto {
    @IsString({ message: 'La compatibilidad de horario debe ser texto.' })
    @IsOptional()
    CompatibilidadHorario: string;

    @IsNumberString({}, { message: 'La compatibilidad de carga horaria debe ser un número en formato texto.' })
    @IsOptional()
    CompatibilidadCargaHorario: string;

    @IsString({ message: 'La institución debe ser texto.' })
    @IsOptional()
    CompatibilidadSalarial: string;

    @IsNumberString({}, { message: 'La sumatoria total debe ser un número en formato texto.' })
    @IsOptional()
    sumatoriaTotal: string;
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
