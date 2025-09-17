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
exports.TransactionLogsEntity = void 0;
const typeorm_1 = require("typeorm");
const userWeb3_entity_1 = require("../../userWeb3/entities/userWeb3.entity");
let TransactionLogsEntity = class TransactionLogsEntity {
};
exports.TransactionLogsEntity = TransactionLogsEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], TransactionLogsEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '' }),
    __metadata("design:type", String)
], TransactionLogsEntity.prototype, "paymentType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '' }),
    __metadata("design:type", String)
], TransactionLogsEntity.prototype, "txHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], TransactionLogsEntity.prototype, "blockNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], TransactionLogsEntity.prototype, "amount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '' }),
    __metadata("design:type", String)
], TransactionLogsEntity.prototype, "currency", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '' }),
    __metadata("design:type", String)
], TransactionLogsEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '' }),
    __metadata("design:type", String)
], TransactionLogsEntity.prototype, "eventType", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => userWeb3_entity_1.UserWeb3Entity, user => user.userTransactionLogs, {
        nullable: false,
        onDelete: 'CASCADE',
        eager: false,
    }),
    (0, typeorm_1.JoinColumn)({ name: 'userId' }),
    __metadata("design:type", userWeb3_entity_1.UserWeb3Entity)
], TransactionLogsEntity.prototype, "user", void 0);
exports.TransactionLogsEntity = TransactionLogsEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'transaction_logs' })
], TransactionLogsEntity);
//# sourceMappingURL=transactionLogs.entity.js.map