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
exports.UserInventoryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class UserInventoryDto {
}
exports.UserInventoryDto = UserInventoryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], UserInventoryDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "https://example.com/img1.png" }),
    __metadata("design:type", String)
], UserInventoryDto.prototype, "imgOneUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "https://example.com/img2.png" }),
    __metadata("design:type", String)
], UserInventoryDto.prototype, "imgTwoUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "cyberpunk" }),
    __metadata("design:type", String)
], UserInventoryDto.prototype, "style", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "blend,overlay" }),
    __metadata("design:type", String)
], UserInventoryDto.prototype, "combineModes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "https://example.com/final.png" }),
    __metadata("design:type", String)
], UserInventoryDto.prototype, "imgFinalUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "This is the final generated image" }),
    __metadata("design:type", String)
], UserInventoryDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "uuid-of-user-or-number-id" }),
    __metadata("design:type", Object)
], UserInventoryDto.prototype, "userId", void 0);
//# sourceMappingURL=userInventory.dto.js.map