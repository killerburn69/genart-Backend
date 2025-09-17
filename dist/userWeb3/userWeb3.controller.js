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
exports.UserWeb3Controller = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const userWeb3_service_1 = require("./userWeb3.service");
const dtos_1 = require("./dtos");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
let UserWeb3Controller = class UserWeb3Controller {
    constructor(userWeb3Service) {
        this.userWeb3Service = userWeb3Service;
    }
    async genAI(body) {
        return this.userWeb3Service.genImage(body);
    }
    me(user) {
        return this.userWeb3Service.claimRewardDaily(user);
    }
};
exports.UserWeb3Controller = UserWeb3Controller;
__decorate([
    (0, common_1.Post)("gen"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.ImageGenDto]),
    __metadata("design:returntype", Promise)
], UserWeb3Controller.prototype, "genAI", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('claim'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UserWeb3Controller.prototype, "me", null);
exports.UserWeb3Controller = UserWeb3Controller = __decorate([
    (0, common_1.Controller)("user-web3"),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiTags)("User Web3"),
    __metadata("design:paramtypes", [userWeb3_service_1.UserWeb3Service])
], UserWeb3Controller);
//# sourceMappingURL=userWeb3.controller.js.map