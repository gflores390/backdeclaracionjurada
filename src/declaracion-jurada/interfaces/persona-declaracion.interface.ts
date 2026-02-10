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
