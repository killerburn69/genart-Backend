import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { join } from 'path';

import { AppController } from './app.controller';
import { AppService } from './app.service';

// Middleware
import { LoggerMiddleware } from './common/middleware/logger.middleware';

// Modules
import { AuthWeb3Module } from './authWeb3/authWeb3.module';
import { UserWeb3Module } from './userWeb3/userWeb3.module';
import { TransactionLogsModule } from './transactionLogs/transactionLogs.module';
import { UserInventoryModule } from './userInventory/userInventory.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
// import { CitiesModule } from './cities/cities.module';
// import { UsersModule } from './users/users.module';
// import { AuthModule } from './auth/auth.module';
// import { UploadModule } from './upload/upload.module';

@Module({
  imports: [
    // Load .env
    ConfigModule.forRoot({ isGlobal: true }),

    // Throttler (rate limiting)
    ThrottlerModule.forRoot([
      {
        name: 'short',
        ttl: 1000, // 1 second
        limit: 3,  // 3 requests / second
      },
      {
        name: 'medium',
        ttl: 10000, // 10 seconds
        limit: 20,  // 20 requests / 10 seconds
      },
      {
        name: 'long',
        ttl: 60000, // 1 minute
        limit: 100, // 100 requests / minute
      },
    ]),

    // Database connection
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const isProd = configService.get<string>('NODE_ENV') === 'production';
        const databaseUrl = configService.get<string>('DATABASE_URL');

        console.log(`DB mode: ${isProd ? 'production' : 'development'}`);

        return {
          type: 'postgres',
          url: databaseUrl || undefined,
          host: databaseUrl ? undefined : configService.get<string>('DB_HOST'),
          port: databaseUrl ? undefined : configService.get<number>('DB_PORT'),
          username: databaseUrl ? undefined : configService.get<string>('DB_USERNAME'),
          password: databaseUrl ? undefined : configService.get<string>('DB_PASSWORD'),
          database: databaseUrl ? undefined : configService.get<string>('DB_NAME'),

          // Entities & migrations
          entities: [join(__dirname, '**', '*.entity.{ts,js}')],
          migrations: [join(__dirname, 'migrations/*.{ts,js}')],
          migrationsTableName: 'migrations',

          // Auto load entities when importing TypeOrmModule.forFeature()
          autoLoadEntities: true,

          // Sync schema chỉ bật ở dev
          synchronize: !isProd,

          // Run migrations automatically ở production (optional)
          migrationsRun: isProd,

          logging: !isProd,
          ssl: isProd ? { rejectUnauthorized: false } : false,
        };
      },
    }),

    // Domain modules
    AuthWeb3Module,
    UserWeb3Module,
    CloudinaryModule
    // TransactionLogsModule,
    // UserInventoryModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard, // apply global throttling guard
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*'); // global middleware
  }
}
