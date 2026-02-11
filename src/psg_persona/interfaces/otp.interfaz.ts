export interface CodigoInterface {
    personaCi: string;
    celularEnmascarado: string;
    duracionSegundos: number;
    expiracionTimestamp: number;
    expiracionCadena: string;
}

export interface verificaCodigo {
    personaCi: string;
    token: string;
}

export interface respuestaCodigo {
    otp: string;
    celularEnmascarado: string;
    correoEnmascarado: string;
}