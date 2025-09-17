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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionLogsRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../entities");
let TransactionLogsRepository = class TransactionLogsRepository {
    constructor(transactionLogsModel) {
        this.transactionLogsModel = transactionLogsModel;
    }
    async findById(id) {
        return await this.transactionLogsModel.findOneBy({
            id: id,
        });
    }
    async findByOne(query) {
        return await this.transactionLogsModel.findOne({
            where: query,
        });
    }
    async findByIdAndUpdate(id, data) {
        return await this.transactionLogsModel.update({ id: id }, data);
    }
    async findByOneAndUpdate(query, data) {
        return await this.transactionLogsModel.update(query, data);
    }
    async findByIdAndDelete(id) {
        return await this.transactionLogsModel.delete({ id: id });
    }
    async findByOneAndDelete(query) {
        return await this.transactionLogsModel.delete(query);
    }
    async findAllQuery(query) {
        return await this.transactionLogsModel.find({
            where: query
        });
    }
    async create(data) {
        const entity = this.transactionLogsModel.create(data);
        return this.transactionLogsModel.save(entity);
    }
    async findDuplicateTransactions() {
        return this.transactionLogsModel
            .createQueryBuilder('tx')
            .select('tx.txHash', 'txHash')
            .addSelect('COUNT(tx.id)', 'count')
            .groupBy('tx.txHash')
            .having('COUNT(tx.id) > 1')
            .getRawMany();
    }
};
exports.TransactionLogsRepository = TransactionLogsRepository;
exports.TransactionLogsRepository = TransactionLogsRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.TransactionLogsEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TransactionLogsRepository);
//# sourceMappingURL=transactionLogs.repository.js.map