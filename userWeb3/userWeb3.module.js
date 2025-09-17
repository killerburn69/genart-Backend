"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserWeb3Module = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const userWeb3_controller_1 = require("./userWeb3.controller");
const userWeb3_service_1 = require("./userWeb3.service");
const repositories_1 = require("./repositories");
const entities_1 = require("./entities");
const credits_service_1 = require("./credits.service");
const transactionLogs_module_1 = require("../transactionLogs/transactionLogs.module");
const cloudinary_service_1 = require("../cloudinary/cloudinary.service");
let UserWeb3Module = class UserWeb3Module {
};
exports.UserWeb3Module = UserWeb3Module;
exports.UserWeb3Module = UserWeb3Module = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([entities_1.UserWeb3Entity]),
            (0, common_1.forwardRef)(() => transactionLogs_module_1.TransactionLogsModule),
        ],
        controllers: [userWeb3_controller_1.UserWeb3Controller],
        providers: [userWeb3_service_1.UserWeb3Service, repositories_1.UserWeb3Repository, credits_service_1.CreditService, cloudinary_service_1.CloudinaryService],
        exports: [userWeb3_service_1.UserWeb3Service, repositories_1.UserWeb3Repository, credits_service_1.CreditService],
    })
], UserWeb3Module);
//# sourceMappingURL=userWeb3.module.js.map