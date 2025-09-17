"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserInventoryModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const userInventory_controller_1 = require("./userInventory.controller");
const userInventory_service_1 = require("./userInventory.service");
const repositories_1 = require("./repositories");
const entities_1 = require("./entities");
let UserInventoryModule = class UserInventoryModule {
};
exports.UserInventoryModule = UserInventoryModule;
exports.UserInventoryModule = UserInventoryModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([entities_1.UserInventoryEntity])],
        controllers: [userInventory_controller_1.UserInventoryController],
        providers: [userInventory_service_1.UserInventoryService, repositories_1.UserInventoryRepository],
        exports: [userInventory_service_1.UserInventoryService, repositories_1.UserInventoryRepository],
    })
], UserInventoryModule);
//# sourceMappingURL=userInventory.module.js.map