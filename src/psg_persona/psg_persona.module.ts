import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { PsgPersonaService } from './psg_persona.service';
import { PsgPersonaController } from './psg_persona.controller';
import { PsgPersona } from './entities/psg_persona.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RedisModule } from 'src/Cache/Redis.module';
import { PsgPersonaRepository } from './psg_persona.repository';
import { DeclaracionJuradaModule } from 'src/declaracion-jurada/declaracion-jurada.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [
    TypeOrmModule.forFeature([PsgPersona]),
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
    ConfigModule,
    RedisModule,
    DeclaracionJuradaModule,
    HttpModule,
  ],
  controllers: [PsgPersonaController],
  providers: [PsgPersonaService, PsgPersonaRepository, JwtStrategy],
  exports: [TypeOrmModule, PsgPersonaService, PsgPersonaRepository]
})
export class PsgPersonaModule { }
