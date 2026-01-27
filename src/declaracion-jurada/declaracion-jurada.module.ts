import { Module } from '@nestjs/common';
import { DeclaracionJuradaService } from './declaracion-jurada.service';
import { DeclaracionJuradaController } from './declaracion-jurada.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { DeclaracionJurada, DeclaracionJuradaSchema } from './schemas/declaracion-jurada.schema';
import { PrinterModule } from 'src/printer/printer.module';
import { DatosPersonales, DatosPersonalesSchema } from './schemas/datos-personales.schema';
import { HttpModule } from '@nestjs/axios';
import { JwtStrategy } from 'src/declaracion-jurada/strategies/jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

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
  providers: [DeclaracionJuradaService, JwtStrategy],
  exports: [DeclaracionJuradaService]
})
export class DeclaracionJuradaModule { }
