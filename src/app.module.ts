import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DeclaracionJuradaModule } from './declaracion-jurada/declaracion-jurada.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // Configuración dinámica de TypeORM con Mongo
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const env = config.get<string>('NODE_ENV') || 'development';
        const uri = env === 'production'
          ? config.get<string>('MONGO_URI_PROD')
          : config.get<string>('MONGO_URI_DEV');

        return {
          type: 'mongodb',
          url: uri,
          database: config.get<string>('MONGO_DB_NAME'),
          // entities: [Student],
          entities: [__dirname + '/../**/*.entity.js'],
          synchronize: config.get<string>('TYPEORM_SYNC') === 'true',
          logging: env === 'development'
        };
      },
    }),
    DeclaracionJuradaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
