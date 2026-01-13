import { PartialType } from '@nestjs/mapped-types';
import { CreatePsgUnidadAcademicaDto } from './create-psg_unidad_academica.dto';

export class UpdatePsgUnidadAcademicaDto extends PartialType(CreatePsgUnidadAcademicaDto) {}
