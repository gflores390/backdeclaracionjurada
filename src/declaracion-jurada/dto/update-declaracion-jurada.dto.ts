import { PartialType } from '@nestjs/mapped-types';
import { CreateFormularioDto } from './create-declaracion-jurada.dto';


export class UpdateDeclaracionJuradaDto extends PartialType(CreateFormularioDto) { }
