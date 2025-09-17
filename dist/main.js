"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const response_interceptor_1 = require("./custom/response.interceptor");
const all_exception_filter_1 = require("./custom/all-exception.filter");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    if (process.env.NODE_ENV !== 'production') {
        app.enableCors({
            origin: true,
            methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
            allowedHeaders: ['Content-Type', 'Authorization'],
            credentials: true,
        });
    }
    else {
        app.enableCors({
            origin: [
                'https://pg-crud-frontend-44cu.vercel.app',
                'https://pg-crud-frontend-44cu-saadamir1s-projects.vercel.app/',
            ],
            methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
            allowedHeaders: ['Content-Type', 'Authorization'],
            credentials: true,
        });
    }
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.useGlobalInterceptors(new response_interceptor_1.ResponseInterceptor());
    app.useGlobalFilters(new all_exception_filter_1.AllExceptionsFilter());
    app.enableVersioning({
        type: common_1.VersioningType.URI,
        defaultVersion: '1',
        prefix: 'api/v',
    });
    const config = new swagger_1.DocumentBuilder()
        .setTitle('NestJS Professional Foundation API')
        .setDescription('Production-ready REST API with JWT authentication, RBAC, audit logging, and comprehensive features')
        .setVersion('1.0')
        .addServer('http://localhost:5555', 'Development')
        .addServer('https://nestjs-pg-crud.onrender.com', 'Production')
        .addBearerAuth()
        .addTag('auth', 'Authentication endpoints')
        .addTag('users', 'User management endpoints')
        .addTag('cities', 'Cities CRUD endpoints (Example)')
        .addTag('upload', 'File upload endpoints')
        .addTag('health', 'Health check endpoints')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document, {
        swaggerOptions: {
            persistAuthorization: true,
            supportedSubmitMethods: ['get', 'post', 'put', 'delete', 'patch'],
            tryItOutEnabled: true,
        },
    });
    await app.listen(process.env.PORT ?? 3000);
    console.log('API running on http://localhost:3000');
    console.log('API v1 available at http://localhost:3000/api/v1');
    console.log('Swagger documentation available at http://localhost:3000/api/docs');
}
bootstrap();
//# sourceMappingURL=main.js.map