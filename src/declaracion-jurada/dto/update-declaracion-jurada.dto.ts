import { PartialType } from '@nestjs/mapped-types';
import { CreateDeclaracionJuradaDto } from './create-declaracion-jurada.dto';

export class UpdateDeclaracionJuradaDto extends PartialType(CreateDeclaracionJuradaDto) {}
