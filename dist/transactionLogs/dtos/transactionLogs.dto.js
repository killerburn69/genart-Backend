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
exports.TransactionLogDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class TransactionLogDto {
}
exports.TransactionLogDto = TransactionLogDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], TransactionLogDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'credit_card' }),
    __metadata("design:type", String)
], TransactionLogDto.prototype, "paymentType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '0xabc123def456...' }),
    __metadata("design:type", String)
], TransactionLogDto.prototype, "txHash", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '12345678', description: 'Block number (bigint, trả về string)' }),
    __metadata("design:type", String)
], TransactionLogDto.prototype, "blockNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '5000000000000000000', description: 'Số lượng token/tiền (bigint, trả về string)' }),
    __metadata("design:type", Number)
], TransactionLogDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'ETH' }),
    __metadata("design:type", String)
], TransactionLogDto.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'success' }),
    __metadata("design:type", String)
], TransactionLogDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'TRANSFER' }),
    __metadata("design:type", String)
], TransactionLogDto.prototype, "eventType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'uuid-or-id-of-user', description: 'ID của user (FK tới UserWeb3Entity)' }),
    __metadata("design:type", Object)
], TransactionLogDto.prototype, "user", void 0);
//# sourceMappingURL=transactionLogs.dto.js.map