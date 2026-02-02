import {
    IsBoolean,
    IsNotEmpty,
    IsNumber,
    IsString,
    Length
} from 'class-validator';

export class CreateDiasDto {

    @IsNumber({}, { message: 'El ID del día debe ser un número' })
    @IsNotEmpty({ message: 'El ID del día es obligatorio' })
    id_dia: number;

    @IsString({ message: 'El nombre del día debe ser texto' })
    @IsNotEmpty({ message: 'El nombre del día es obligatorio' })
    @Length(3, 10, {
        message: 'El nombre del día debe tener entre 3 y 10 caracteres'
    })
    dia: string;

    @IsString({ message: 'El nombre corto debe ser texto' })
    @IsNotEmpty({ message: 'El nombre corto es obligatorio' })
    @Length(2, 3, {
        message: 'El nombre corto debe tener entre 2 y 3 caracteres'
    })
    nombreCorto: string;

    @IsBoolean({ message: 'El campo día laboral debe ser verdadero o falso' })
    @IsNotEmpty({ message: 'Debe indicar si es día laboral' })
    diaLaboral: boolean;
}
