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
exports.UserInventoryEntity = void 0;
const entities_1 = require("../../userWeb3/entities");
const typeorm_1 = require("typeorm");
let UserInventoryEntity = class UserInventoryEntity {
};
exports.UserInventoryEntity = UserInventoryEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], UserInventoryEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: "" }),
    __metadata("design:type", String)
], UserInventoryEntity.prototype, "imgOneUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "" }),
    __metadata("design:type", String)
], UserInventoryEntity.prototype, "imgTwoUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: "" }),
    __metadata("design:type", String)
], UserInventoryEntity.prototype, "style", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "" }),
    __metadata("design:type", String)
], UserInventoryEntity.prototype, "combineModes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "" }),
    __metadata("design:type", String)
], UserInventoryEntity.prototype, "imgFinalUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "" }),
    __metadata("design:type", String)
], UserInventoryEntity.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entities_1.UserWeb3Entity, user => user.userInventory, {
        nullable: false,
        onDelete: "CASCADE",
        eager: false
    }),
    (0, typeorm_1.JoinColumn)({ name: "userId" }),
    __metadata("design:type", entities_1.UserWeb3Entity)
], UserInventoryEntity.prototype, "user", void 0);
exports.UserInventoryEntity = UserInventoryEntity = __decorate([
    (0, typeorm_1.Entity)({ name: "user_inventory" })
], UserInventoryEntity);
//# sourceMappingURL=userInventory.entity.js.map