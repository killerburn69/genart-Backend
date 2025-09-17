"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const config_1 = require("@nestjs/config");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const configService = new config_1.ConfigService();
exports.AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    host: configService.get('DB_HOST') || 'localhost',
    port: configService.get('DB_PORT') || 5432,
    username: configService.get('DB_USERNAME') || 'dev',
    password: configService.get('DB_PASSWORD') || 'secret',
    database: configService.get('DB_NAME') || 'demo',
    entities: ['src/**/*.entity{.ts,.js}'],
    migrations: ['src/migrations/*.{ts,js}'],
    migrationsTableName: 'migrations',
    synchronize: false,
    logging: configService.get('NODE_ENV') === 'development',
});
//# sourceMappingURL=data-source.js.map