import { IsOptional, IsString, IsEmail, Matches, Length } from 'class-validator';

export class CreateOtpDto {
    @IsString()
    @Matches(/^\d{8}$/, { message: 'El código debe ser válido (solo números, 8 dígitos)' })
    celular: string;

    @IsOptional()
    @IsEmail({}, { message: 'El correo debe ser válido' })
    correo?: string;

    @IsString()
    @IsString({ message: 'El campo persona debe ser una cadena de texto' })
    persona: string;

    @IsOptional()
    @IsString({ message: 'El campo persona debe ser una cadena de texto' })
    declaracion?: string;
}

export class CheckOtpDto {
    @IsString()
    @Matches(/^\d{6}$/, { message: 'El código debe ser válido (solo números, 6 dígitos)' })
    codigo: string;

    @IsString({ message: 'El campo persona_ci es obligatorio' })
    persona_ci: string;
}

export class OtpSoporteDto {
    @IsOptional()
    @IsString()
    @Matches(/^\d{7,15}$/, { message: 'El teléfono debe ser válido (solo números, 7 a 15 dígitos)' })
    celular?: string;

    @IsOptional()
    @IsEmail({}, { message: 'El correo debe ser válido' })
    correo?: string;

    @IsString({ message: 'El campo persona debe ser una cadena de texto' })
    persona_ci: string;
}