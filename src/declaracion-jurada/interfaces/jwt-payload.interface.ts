export interface JwtPayload {
    jti?: string;
    id?: string;
    scope: string;
    iat: number;
    exp?: number;
    data?: {
        dominio_origen?: string;
        ip_origen?: string;
    };
}
