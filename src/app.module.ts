import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DeclaracionJuradaModule } from './declaracion-jurada/declaracion-jurada.module';
import { MongooseModule } from '@nestjs/mongoose';
import { BasicReportsModule } from './basic-reports/basic-reports.module';
import { PrinterModule } from './printer/printer.module';
import * as mongoose from 'mongoose';

@Module({
  // .env
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env'
    }),

    // Conexion a MongoDB
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI_DEV'),
        dbName: configService.get<string>('MONGO_DB_NAME'),
      }),
      inject: [ConfigService],
    }),

    DeclaracionJuradaModule,

    BasicReportsModule,

    PrinterModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  // Habilita el debug de Mongoose en el constructor
  constructor() {
    mongoose.set('debug', true);
  }
}
