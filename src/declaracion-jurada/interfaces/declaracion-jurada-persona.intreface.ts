import { EstadoFormulario } from "../dto/create-declaracion-jurada.dto";

export interface DeclaracionJurada {
    idFormularioDeclaracionJurada?: string;
    numeroDeclaracion?: number;
    mesDeclaracion?: string;
    idGestion?: number;
    sumatoriaTotal?: number;
    fechaDeclaracion?: Date;
    estado?: EstadoFormulario;
    mensaje?: string;
}

export interface PersonaFormulario {
    nombresApellidos: string;
    ci: string;
    tipoDocumento: string;
    fechaNacimiento: Date;
    celular: string;
    telefono: string;
    celularReferencia: string;
    correo: string;
    domicilio: string;
    declaracionJurada: DeclaracionJurada;
}

// Definimos los tipos para los horarios
export interface Horario {
    horaInicio: string;
    horaFin: string;
    dia: string;
}

// Actividades docentes
export interface ActividadDocente {
    dependenciaDecanaturaArea: string;
    carreraInstituto: string;
    materiaSigla: string;
    categoriaDocente: string;
    cargo: string;
    cargaHoraria: number;
    fechaInicio: Date;
    fechaFin: Date;
    totalGanado: number;
    horarios: Horario[];
}

// Actividades administrativas
export interface ActividadAdministrativa {
    nombreInstitucion: string;
    nivelCargoOcupacional: string;
    actividadPublicaPrivada: string;
    fechaInicio: Date;
    fechaFin: Date;
    cargaHoraria: number;
    totalGanado: number;
    horarios: Horario[];
}

// Actividades extrauniversitarias
export interface ActividadExtra {
    nombreInstitucion: string;
    nivelCargoOcupacional: string;
    categoriaDocente: string;
    actividadPublicaPrivada: string;
    cargaHoraria: number;
    fechaInicio: Date;
    fechaFin: Date;
    totalGanado: number;
    horarios: Horario[];
}

// Profesionales jubilados
export interface ProfesionalJubilado {
    nombreInstitucion: string;
    nivelCargoOcupacional: string;
    fechaJubilacion: Date;
    montoTitular: number;
}

export interface personaFormularioInterface {
    persona: PersonaFormulario;
    actividadesDocentes: ActividadDocente[];
    actividadesAdministrativa: ActividadAdministrativa[];
    actividadesExtra: ActividadExtra[];
    profesionalesJubilados: ProfesionalJubilado[];
}