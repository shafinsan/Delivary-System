import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

import { UsersModule } from './users/users.module';

import { MerchantModule } from './merchant/merchant.module';
import { AdminModule } from './admin/admin.module';
import { StoreModule } from './store/store.module';
import { ParcelModule } from './parcel/parcel.module';
import { MailerModule } from './shared/mailer/mailer.module';
import { SmsModule } from './shared/sms/sms.module';
import { AppController } from './app.controller';
import { SeederModule } from './seeder/seeder.module';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        type: 'postgres',
        host: cfg.get<string>('DB_HOST'),
        port: parseInt(cfg.get<string>('DB_PORT') || '5432', 10),
        username: cfg.get<string>('DB_USER'),
        password: cfg.get<string>('DB_PASS'),
        database: cfg.get<string>('DB_NAME'),
        ssl: cfg.get<string>('DB_SSL') === 'true',
        autoLoadEntities: true,
        synchronize: true // dev only
      }),
    }),
    MailerModule,
    SmsModule,
    UsersModule,
    AuthModule,
    MerchantModule,
    AdminModule,
    AuthModule,
    StoreModule,
    ParcelModule,
    SeederModule
  ],
})
export class AppModule {}
