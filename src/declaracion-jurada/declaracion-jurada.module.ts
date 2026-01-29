import { Module } from '@nestjs/common';
// import { DeclaracionJuradaService } from './declaracion-jurada.service';
// import { DeclaracionJuradaController } from './declaracion-jurada.controller';
import { PrinterModule } from 'src/printer/printer.module';
import { HttpModule } from '@nestjs/axios';
import { JwtStrategy } from 'src/declaracion-jurada/strategies/jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PsgActividadAdministrativaPublicaPrivado, PsgActividadDocente, PsgActividadExtraUniversitaria, PsgFormulario, PsgProfesionalJubilado } from './entities/index';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PsgActividadDocente,
      PsgActividadExtraUniversitaria,
      PsgActividadAdministrativaPublicaPrivado,
      PsgFormulario,
      PsgProfesionalJubilado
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
  // controllers: [DeclaracionJuradaController],
  // providers: [DeclaracionJuradaService, JwtStrategy],
  // exports: [TypeOrmModule, DeclaracionJuradaService]
})
export class DeclaracionJuradaModule { }
