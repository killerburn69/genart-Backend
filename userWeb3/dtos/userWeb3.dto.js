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
exports.ImageGenDto = exports.LoginUserDto = exports.RegisterUserDto = exports.UserWeb3Dto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class UserWeb3Dto {
}
exports.UserWeb3Dto = UserWeb3Dto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], UserWeb3Dto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '0x1234abcd5678efgh' }),
    __metadata("design:type", String)
], UserWeb3Dto.prototype, "walletAddress", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'user@example.com' }),
    __metadata("design:type", String)
], UserWeb3Dto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'abcdef' }),
    __metadata("design:type", String)
], UserWeb3Dto.prototype, "password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: false }),
    __metadata("design:type", Boolean)
], UserWeb3Dto.prototype, "isRegister", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100 }),
    __metadata("design:type", Number)
], UserWeb3Dto.prototype, "credits", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-09-07T12:34:56.000Z' }),
    __metadata("design:type", Date)
], UserWeb3Dto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-09-07T12:34:56.000Z' }),
    __metadata("design:type", Date)
], UserWeb3Dto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: null }),
    __metadata("design:type", Object)
], UserWeb3Dto.prototype, "deletedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'abcde' }),
    __metadata("design:type", String)
], UserWeb3Dto.prototype, "resetPasswordNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'abcde' }),
    __metadata("design:type", String)
], UserWeb3Dto.prototype, "refreshToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], UserWeb3Dto.prototype, "claimDate", void 0);
class RegisterUserDto {
}
exports.RegisterUserDto = RegisterUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'user@example.com' }),
    (0, class_validator_1.IsEmail)({}, { message: 'Email must be valid' }),
    __metadata("design:type", String)
], RegisterUserDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'abcdef' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(6, { message: 'Password must be at least 6 characters' }),
    __metadata("design:type", String)
], RegisterUserDto.prototype, "password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'abcdef' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RegisterUserDto.prototype, "confirmPassword", void 0);
class LoginUserDto {
}
exports.LoginUserDto = LoginUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'user@example.com' }),
    (0, class_validator_1.IsEmail)({}, { message: 'Email must be valid' }),
    __metadata("design:type", String)
], LoginUserDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'abcdef' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(6, { message: 'Password must be at least 6 characters' }),
    __metadata("design:type", String)
], LoginUserDto.prototype, "password", void 0);
class ImageGenDto {
}
exports.ImageGenDto = ImageGenDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'https://example.com' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ImageGenDto.prototype, "imgLink1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'https://example.com' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ImageGenDto.prototype, "imgLink2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Style image you want' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ImageGenDto.prototype, "style", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Mode of this picture" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ImageGenDto.prototype, "mode", void 0);
//# sourceMappingURL=userWeb3.dto.js.map