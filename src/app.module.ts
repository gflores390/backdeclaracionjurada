import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DeclaracionJuradaModule } from './declaracion-jurada/declaracion-jurada.module';
import { PrinterModule } from './printer/printer.module';
import { seconds, ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PsgUnidadAcademicaModule } from './psg_unidad_academica/psg_unidad_academica.module';
import { PsgPersonaModule } from './psg_persona/psg_persona.module';

@Module({
  // .env
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env'
    }),

    // Rate Limit
    ThrottlerModule.forRoot({
      throttlers: [{
        ttl: seconds(1),
        limit: 4,
      }],
      errorMessage: 'Ha excedido el número permitido de solicitudes. Por favor, intente nuevamente más tarde.',
    }),

    // Conexion a PostgreSQL
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      autoLoadEntities: true,
      synchronize: process.env.TYPEORM_SYNC === 'true',
      logging: true,
    }),
    DeclaracionJuradaModule,
    PrinterModule,
    PsgUnidadAcademicaModule,
    PsgPersonaModule,
  ],
  controllers: [AppController],
  providers: [{
    provide: APP_GUARD,
    useClass: ThrottlerGuard,
  }, AppService],
})
export class AppModule {
}
