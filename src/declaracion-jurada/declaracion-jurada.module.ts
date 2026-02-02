import { Module } from '@nestjs/common';
import { PrinterModule } from 'src/printer/printer.module';
import { HttpModule } from '@nestjs/axios';
import { JwtStrategy } from 'src/declaracion-jurada/strategies/jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PsgActividadAdministrativaPublicaPrivado, PsgActividadDocente, PsgActividadExtraUniversitaria, PsgDias, PsgFormulario, PsgHorario, PsgProfesionalJubilado } from './entities/index';
import { DeclaracionJuradaController } from './declaracion-jurada.controller';
import { DeclaracionJuradaRepository } from './declaracion-jurada.repository';
import { PsgPersona } from 'src/psg_persona/entities/psg_persona.entity';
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
      PsgPersona,
      PsgGestion,
      PsgDias,
      PsgHorario,
    ]),
    HttpModule,
    PrinterModule,
    ConfigModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        return {
          secret: configService.get('JWT_SECRET'),
          signOptions: { expiresIn: '2h' },
        };
      },
    }),
  ],
  controllers: [DeclaracionJuradaController],
  providers: [DeclaracionJuradaService, DeclaracionJuradaRepository, JwtStrategy],
  exports: [TypeOrmModule, DeclaracionJuradaService, DeclaracionJuradaRepository]
})
export class DeclaracionJuradaModule { }
