import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { PsgPersonaService } from './psg_persona.service';
import { PsgPersonaController } from './psg_persona.controller';
import { PsgPersona } from './entities/psg_persona.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RedisModule } from 'src/Cache/Redis.module';
import { PsgPersonaRepository } from './psg_persona.repository';
import { DeclaracionJuradaModule } from 'src/declaracion-jurada/declaracion-jurada.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([PsgPersona]),
    RedisModule,
    DeclaracionJuradaModule,
    HttpModule
  ],
  controllers: [PsgPersonaController],
  providers: [PsgPersonaService, PsgPersonaRepository],
  exports: [TypeOrmModule, PsgPersonaService]
})
export class PsgPersonaModule { }
