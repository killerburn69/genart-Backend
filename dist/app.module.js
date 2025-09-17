"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const throttler_1 = require("@nestjs/throttler");
const path_1 = require("path");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const logger_middleware_1 = require("./common/middleware/logger.middleware");
const authWeb3_module_1 = require("./authWeb3/authWeb3.module");
const userWeb3_module_1 = require("./userWeb3/userWeb3.module");
const cloudinary_module_1 = require("./cloudinary/cloudinary.module");
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(logger_middleware_1.LoggerMiddleware).forRoutes('*');
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            throttler_1.ThrottlerModule.forRoot([
                {
                    name: 'short',
                    ttl: 1000,
                    limit: 3,
                },
                {
                    name: 'medium',
                    ttl: 10000,
                    limit: 20,
                },
                {
                    name: 'long',
                    ttl: 60000,
                    limit: 100,
                },
            ]),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => {
                    const isProd = configService.get('NODE_ENV') === 'production';
                    const databaseUrl = configService.get('DATABASE_URL');
                    console.log(`DB mode: ${isProd ? 'production' : 'development'}`);
                    return {
                        type: 'postgres',
                        url: databaseUrl || undefined,
                        host: databaseUrl ? undefined : configService.get('DB_HOST'),
                        port: databaseUrl ? undefined : configService.get('DB_PORT'),
                        username: databaseUrl ? undefined : configService.get('DB_USERNAME'),
                        password: databaseUrl ? undefined : configService.get('DB_PASSWORD'),
                        database: databaseUrl ? undefined : configService.get('DB_NAME'),
                        entities: [(0, path_1.join)(__dirname, '**', '*.entity.{ts,js}')],
                        migrations: [(0, path_1.join)(__dirname, 'migrations/*.{ts,js}')],
                        migrationsTableName: 'migrations',
                        autoLoadEntities: true,
                        synchronize: !isProd,
                        migrationsRun: isProd,
                        logging: !isProd,
                        ssl: isProd ? { rejectUnauthorized: false } : false,
                    };
                },
            }),
            authWeb3_module_1.AuthWeb3Module,
            userWeb3_module_1.UserWeb3Module,
            cloudinary_module_1.CloudinaryModule
        ],
        controllers: [app_controller_1.AppController],
        providers: [
            app_service_1.AppService,
            {
                provide: core_1.APP_GUARD,
                useClass: throttler_1.ThrottlerGuard,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map