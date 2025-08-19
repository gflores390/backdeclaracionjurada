import { Module } from '@nestjs/common';
import { DeclaracionJuradaService } from './declaracion-jurada.service';
import { DeclaracionJuradaController } from './declaracion-jurada.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { DeclaracionJurada, DeclaracionJuradaSchema } from './schemas/declaracion-jurada.schema';
import { PrinterModule } from 'src/printer/printer.module';

@Module({
  imports: [
    MongooseModule.forFeature(
      [{
        name: DeclaracionJurada.name,
        schema: DeclaracionJuradaSchema
      }]
    ),
    PrinterModule,
  ],
  controllers: [DeclaracionJuradaController],
  providers: [DeclaracionJuradaService],
  exports: [DeclaracionJuradaService]
})
export class DeclaracionJuradaModule { }
