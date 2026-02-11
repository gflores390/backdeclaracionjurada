import { EstadoFormulario } from "src/declaracion-jurada/dto/create-declaracion-jurada.dto";

// Definimos los tipos para los horarios
export interface Horario {
    horaInicio: string;
    horaFin: string;
    dia: string;
}

// Actividades docentes
export interface ActividadDocente {
    idActividadDocente: string;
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

// Información de la persona
export interface PersonaPDF {
    ci: string;
    correo: string;
    celular: string;
    telefono: string;
    domicilio: string;
    tipoDocumento: string;
    fechaNacimiento: Date;
    nombresApellidos: string;
    celularReferencia: string;
}

// Interfaz principal del PDF
export interface FormularioInterface {
    idFormularioDeclaracionJurada?: string;
    numeroDeclaracion: number;
    mesDeclaracion: string;
    idGestion: number;
    persona: PersonaPDF;
    sumatoriaTotal: number;
    fechaDeclaracion: Date;
    estado: EstadoFormulario;
    actividadesDocentes: ActividadDocente[];
    actividadesAdministrativa: ActividadAdministrativa[];
    actividadesExtra: ActividadExtra[];
    profesionalesJubilados: ProfesionalJubilado[];
}
