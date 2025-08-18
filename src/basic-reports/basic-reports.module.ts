import { Module } from '@nestjs/common';
import { BasicReportsService } from './basic-reports.service';
import { BasicReportsController } from './basic-reports.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { DeclaracionJurada, DeclaracionJuradaSchema } from 'src/declaracion-jurada/schemas/declaracion-jurada.schema';
import { PrinterModule } from 'src/printer/printer.module';
import { DeclaracionJuradaModule } from 'src/declaracion-jurada/declaracion-jurada.module';

@Module({
  imports: [
    MongooseModule.forFeature(
      [{
        name: DeclaracionJurada.name,
        schema: DeclaracionJuradaSchema
      }]
    ),
    PrinterModule,
    DeclaracionJuradaModule
  ],
  controllers: [BasicReportsController],
  providers: [BasicReportsService],
})
export class BasicReportsModule { }
