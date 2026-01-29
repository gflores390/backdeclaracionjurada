import { PartialType } from '@nestjs/mapped-types';
import { CreatePsgPersonaDto } from './create-psg_persona.dto';

export class UpdatePsgPersonaDto extends PartialType(CreatePsgPersonaDto) {}
