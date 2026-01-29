import { Module } from '@nestjs/common';
import { PsgUnidadAcademicaService } from './psg_unidad_academica.service';
import { PsgUnidadAcademicaController } from './psg_unidad_academica.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PsgUnidadAcademica, PsgGestion } from './entities/index';

@Module({
  controllers: [PsgUnidadAcademicaController],
  providers: [PsgUnidadAcademicaService],
  imports: [
    TypeOrmModule.forFeature([PsgUnidadAcademica, PsgGestion])
  ]
})
export class PsgUnidadAcademicaModule { }
