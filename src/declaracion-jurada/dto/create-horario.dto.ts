import {
    IsNotEmpty,
    IsNumber,
    IsString,
    Matches
} from 'class-validator';
import { PsgDias } from '../entities';

export class CreateHorarioDto {

    @IsNumber({}, { message: 'El ID del día debe ser un número' })
    @IsNotEmpty({ message: 'El ID del día es obligatorio' })
    idDia: PsgDias;

    @IsString({ message: 'La hora de inicio debe ser texto en formato HH:mm o HH:mm:ss' })
    @IsNotEmpty({ message: 'La hora de inicio es obligatoria' })
    @Matches(/^([0-1]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/, {
        message: 'La hora de inicio debe tener formato HH:mm o HH:mm:ss'
    })
    horaInicio: string;

    @IsString({ message: 'La hora de fin debe ser texto en formato HH:mm o HH:mm:ss' })
    @IsNotEmpty({ message: 'La hora de fin es obligatoria' })
    @Matches(/^([0-1]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/, {
        message: 'La hora de fin debe tener formato HH:mm o HH:mm:ss'
    })
    horaFin: string;
}
