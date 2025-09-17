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
exports.UserWeb3Repository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../entities");
let UserWeb3Repository = class UserWeb3Repository {
    constructor(usersWeb3Model) {
        this.usersWeb3Model = usersWeb3Model;
    }
    async findById(id) {
        return await this.usersWeb3Model.findOneBy({
            id: id,
        });
    }
    async findByOne(query) {
        return await this.usersWeb3Model.findOne({
            where: query,
        });
    }
    async findByIdAndUpdate(id, data) {
        return await this.usersWeb3Model.update({ id: id }, data);
    }
    async findByOneAndUpdate(query, data) {
        const result = await this.usersWeb3Model.findOne({
            where: query,
        });
        if (!result)
            return null;
        Object.assign(result, data);
        return await this.usersWeb3Model.save(result);
    }
    async findByIdAndDelete(id) {
        return await this.usersWeb3Model.delete({ id: id });
    }
    async findByOneAndDelete(query) {
        return await this.usersWeb3Model.delete(query);
    }
    async create(data) {
        const entity = this.usersWeb3Model.create(data);
        return this.usersWeb3Model.save(entity);
    }
    async findAll(query) {
        return await this.usersWeb3Model.find({
            where: query
        });
    }
};
exports.UserWeb3Repository = UserWeb3Repository;
exports.UserWeb3Repository = UserWeb3Repository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.UserWeb3Entity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UserWeb3Repository);
//# sourceMappingURL=userWeb3.repository.js.map