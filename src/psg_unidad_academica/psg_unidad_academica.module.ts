import { Module } from '@nestjs/common';
import { PsgUnidadAcademicaService } from './psg_unidad_academica.service';
import { PsgUnidadAcademicaController } from './psg_unidad_academica.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PsgUnidadAcademica } from './entities/psg_unidad_academica.entity';

@Module({
  controllers: [PsgUnidadAcademicaController],
  providers: [PsgUnidadAcademicaService],
  imports: [
    TypeOrmModule.forFeature([PsgUnidadAcademica])
  ]
})
export class PsgUnidadAcademicaModule { }
