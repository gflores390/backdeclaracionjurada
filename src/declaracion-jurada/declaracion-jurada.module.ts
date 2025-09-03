import { Module } from '@nestjs/common';
import { DeclaracionJuradaService } from './declaracion-jurada.service';
import { DeclaracionJuradaController } from './declaracion-jurada.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { DeclaracionJurada, DeclaracionJuradaSchema } from './schemas/declaracion-jurada.schema';
import { PrinterModule } from 'src/printer/printer.module';
import { DatosPersonales, DatosPersonalesSchema } from './schemas/datos-personales.schema';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    HttpModule,
    MongooseModule.forFeature(
      [
        {
          name: DeclaracionJurada.name,
          schema: DeclaracionJuradaSchema
        },
        {
          name: DatosPersonales.name,
          schema: DatosPersonalesSchema
        },
      ]
    ),
    PrinterModule,
  ],
  controllers: [DeclaracionJuradaController],
  providers: [DeclaracionJuradaService],
  exports: [DeclaracionJuradaService]
})
export class DeclaracionJuradaModule { }
