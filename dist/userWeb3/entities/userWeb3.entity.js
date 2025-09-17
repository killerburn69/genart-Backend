"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserWeb3Entity = void 0;
const transactionLogs_entity_1 = require("../../transactionLogs/entities/transactionLogs.entity");
const entities_1 = require("../../userInventory/entities");
const typeorm_1 = require("typeorm");
let UserWeb3Entity = class UserWeb3Entity {
};
exports.UserWeb3Entity = UserWeb3Entity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], UserWeb3Entity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "" }),
    __metadata("design:type", String)
], UserWeb3Entity.prototype, "walletAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true, type: "varchar" }),
    __metadata("design:type", String)
], UserWeb3Entity.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar" }),
    __metadata("design:type", String)
], UserWeb3Entity.prototype, "password", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "boolean", default: false }),
    __metadata("design:type", Boolean)
], UserWeb3Entity.prototype, "isRegister", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0, type: "int" }),
    __metadata("design:type", Number)
], UserWeb3Entity.prototype, "credits", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => entities_1.UserInventoryEntity, inv => inv.user),
    __metadata("design:type", Array)
], UserWeb3Entity.prototype, "userInventory", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => transactionLogs_entity_1.TransactionLogsEntity, trans => trans.user),
    __metadata("design:type", Array)
], UserWeb3Entity.prototype, "userTransactionLogs", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: new Date(), type: "date" }),
    __metadata("design:type", Date)
], UserWeb3Entity.prototype, "claimDate", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], UserWeb3Entity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], UserWeb3Entity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)(),
    __metadata("design:type", Date)
], UserWeb3Entity.prototype, "deletedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: "", type: "varchar" }),
    __metadata("design:type", String)
], UserWeb3Entity.prototype, "resetPasswordNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: "", type: "varchar" }),
    __metadata("design:type", String)
], UserWeb3Entity.prototype, "refreshToken", void 0);
exports.UserWeb3Entity = UserWeb3Entity = __decorate([
    (0, typeorm_1.Entity)({ name: "user_web3" })
], UserWeb3Entity);
//# sourceMappingURL=userWeb3.entity.js.map