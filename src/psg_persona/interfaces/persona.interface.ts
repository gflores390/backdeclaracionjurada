export interface PersonaInterface {
    idPersona: number;
    nombresApellidos: string;
    ci: string;
    tipoDocumento: string;
    fechaNacimiento: Date | null; // Puede ser null si no hay fecha
    celular: string | null;
    telefono: string | null;
    celularReferencia: string | null;
    correo: string | null;
    domicilio: string | null;
}

export interface PersonaContactoInterface {
    idPersona: number;
    ci: string;
    celular: string;
    celularEnmascarado: string;
    correo: string;
    correoEnmascarado: string;
}
export interface PersonaContactoRespuestaInterface {
    ci: string;
    celularEnmascarado?: string;
    correoEnmascarado?: string;
}
