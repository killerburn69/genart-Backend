"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthWeb3Module = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const passport_1 = require("@nestjs/passport");
const typeorm_1 = require("@nestjs/typeorm");
const jwt_strategy_1 = require("./jwt.strategy");
const email_service_1 = require("../common/services/email.service");
const audit_service_1 = require("../common/services/audit.service");
const audit_log_entity_1 = require("../common/entities/audit-log.entity");
const userWeb3_module_1 = require("../userWeb3/userWeb3.module");
const authWeb3_controller_1 = require("./authWeb3.controller");
const authWeb3_service_1 = require("./authWeb3.service");
let AuthWeb3Module = class AuthWeb3Module {
};
exports.AuthWeb3Module = AuthWeb3Module;
exports.AuthWeb3Module = AuthWeb3Module = __decorate([
    (0, common_1.Module)({
        imports: [
            userWeb3_module_1.UserWeb3Module,
            passport_1.PassportModule,
            typeorm_1.TypeOrmModule.forFeature([audit_log_entity_1.AuditLog]),
            jwt_1.JwtModule.register({
                secret: 'jwt-secret-key',
                signOptions: { expiresIn: '1h' },
            }),
        ],
        controllers: [authWeb3_controller_1.AuthWeb3Controller],
        providers: [authWeb3_service_1.AuthWeb3Service, jwt_strategy_1.JwtStrategy, email_service_1.EmailService, audit_service_1.AuditService],
        exports: [authWeb3_service_1.AuthWeb3Service],
    })
], AuthWeb3Module);
//# sourceMappingURL=authWeb3.module.js.map