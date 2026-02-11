import { Module } from '@nestjs/common';
import { PrinterModule } from 'src/printer/printer.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PsgActividadAdministrativaPublicaPrivado, PsgActividadDocente, PsgActividadExtraUniversitaria, PsgDias, PsgFormulario, PsgHorario, PsgProfesionalJubilado } from './entities/index';
import { DeclaracionJuradaController } from './declaracion-jurada.controller';
import { DeclaracionJuradaRepository } from './declaracion-jurada.repository';
import { PsgGestion } from 'src/psg_unidad_academica/entities';
import { DeclaracionJuradaService } from './declaracion-jurada.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PsgActividadDocente,
      PsgActividadExtraUniversitaria,
      PsgActividadAdministrativaPublicaPrivado,
      PsgFormulario,
      PsgProfesionalJubilado,
      PsgGestion,
      PsgDias,
      PsgHorario,
    ]),
    PrinterModule,
  ],
  controllers: [DeclaracionJuradaController],
  providers: [DeclaracionJuradaService, DeclaracionJuradaRepository],
  exports: [TypeOrmModule, DeclaracionJuradaService, DeclaracionJuradaRepository]
})
export class DeclaracionJuradaModule { }
