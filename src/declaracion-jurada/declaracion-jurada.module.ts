import { Module } from '@nestjs/common';
import { DeclaracionJuradaService } from './declaracion-jurada.service';
import { DeclaracionJuradaController } from './declaracion-jurada.controller';

@Module({
  controllers: [DeclaracionJuradaController],
  providers: [DeclaracionJuradaService],
})
export class DeclaracionJuradaModule {}
