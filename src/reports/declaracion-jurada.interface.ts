import { Types } from "mongoose";

interface DocumentoIdentidad {
    tipo: string;
    numero: string;
    expedido?: string;
}
interface Direccion {
    zona?: string;
    urbanizacion?: string;
    avenida?: string;
    calle?: string;
    numeroDomicilio?: string;
}
interface DatosPersonales {
    documentoIdentidad: DocumentoIdentidad;
    nombres: string;
    paterno?: string;
    materno?: string;
    apellidoCasada?: string;
    fechaNacimiento: Date;
    direccion: Direccion;
    telefonoDomicilio?: string;
    celular: string;
    correoElectronico: string;
}

interface Horarios {
    dia?: string;
    inicio?: string;
    fin?: string;
    orden?: number;
}

interface ActividadDocenteAdministrativaData {
    dependenciaDecanaturaArea?: string;
    carreraInstituto?: string;
    materiaCargo?: string;
    categoriaDocenteAdministrativo?: string;
    cargaHoraria?: string;
    horarios?: Horarios[];
    totalGanadoBs?: number;
}

interface ActividadDocenteAdministrativa {
    data?: ActividadDocenteAdministrativaData[];
    bonoDeAntiguedad?: number;
    totalGanadoTotalBs?: number;
}

interface ActividadExtraUniversitaria {
    nombreInstitucion?: string;
    nivelCargoOcupacional?: string;
    actividadPublicaPrivada?: string;
    tiempoCompletoCargaHoraria?: string;
    horarios?: Horarios[];
    totalGanado?: number;
}

interface ActividadAdministrativa {
    nombreInstitucion?: string;
    nivelCargoOcupacional?: string;
    actividadPublicaPrivada?: string;
    modalidadContrato?: string;
    cargaHoraria?: string;
    horarios?: Horarios[];
    totalGanado?: number;
}

interface ProfesionalJubilado {
    nombreInstitucion?: string;
    nivelCargo?: string;
    fechaDeJubilacion?: Date;
    montoTitular?: number;
}
interface OtraInformacion {
    descripcionAdecuacionSalarial?: string;
    institucion?: string;
    documentoRespaldo?: string;
    montoDescuento?: number;
}

interface CompatibilidadSumatoria {
    CompatibilidadHorario?: string;
    CompatibilidadCargaHorario?: string;
    CompatibilidadSalarial?: string;
    sumatoriaTotal?: number;
}



export interface DeclaracionData {
    _id: string;
    // datosPersonales: Types.ObjectId | DatosPersonales;
    datosPersonales: DatosPersonales;
    actividadDocenteAdministrativa: ActividadDocenteAdministrativa;
    actividadExtraUniversitaria: ActividadExtraUniversitaria[];
    actividadAdministrativa: ActividadAdministrativa[];
    profesionalJubilado: ProfesionalJubilado[];
    otraInformacion: OtraInformacion[];
    compatibilidadSumatoria?: CompatibilidadSumatoria;
    __v: number;
}