import {
    IsDateString,
    IsNotEmpty,
    IsNumber,
    IsString,
    Min,
} from 'class-validator';

export class CreatePsgProfesionalJubiladoDto {

    @IsString({ message: 'El nombre de la institución debe ser texto' })
    @IsNotEmpty({ message: 'El nombre de la institución es obligatorio' })
    nombreInstitucion: string;

    @IsString({ message: 'El nivel del cargo ocupacional debe ser texto' })
    @IsNotEmpty({ message: 'El nivel del cargo ocupacional es obligatorio' })
    nivelCargoOcupacional: string;

    @IsDateString({}, { message: 'La fecha de jubilación debe tener formato ISO (YYYY-MM-DD)' })
    @IsNotEmpty({ message: 'La fecha de jubilación es obligatoria' })
    fechaJubilacion: string;

    @IsNumber({}, { message: 'El monto titular debe ser un número' })
    @Min(0, { message: 'El monto titular no puede ser negativo' })
    montoTitular: number;

}
