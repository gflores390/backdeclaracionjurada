import { Module } from '@nestjs/common';
import { PsgPersonaService } from './psg_persona.service';
import { PsgPersonaController } from './psg_persona.controller';
import { PsgPersona } from './entities/psg_persona.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [PsgPersonaController],
  providers: [PsgPersonaService],
  imports: [
    TypeOrmModule.forFeature([PsgPersona])
  ],
})
export class PsgPersonaModule { }
