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
exports.AuthWeb3Controller = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const authWeb3_service_1 = require("./authWeb3.service");
const dtos_1 = require("../userWeb3/dtos");
const throttler_1 = require("@nestjs/throttler");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const jwt_auth_guard_1 = require("./jwt.auth.guard");
let AuthWeb3Controller = class AuthWeb3Controller {
    constructor(authWeb3Service) {
        this.authWeb3Service = authWeb3Service;
    }
    async register(body) {
        return this.authWeb3Service.register(body);
    }
    async login(body) {
        return this.authWeb3Service.login(body.email, body.password, false);
    }
    async forgotPassword(body) {
        return this.authWeb3Service.forgotPassword(body.email);
    }
    async resetPassword(body) {
        return this.authWeb3Service.resetPassword(body.email, body.otp, body.newPassword);
    }
    getNonce() {
        const nonce = this.authWeb3Service.generateNonce();
        return { nonce };
    }
    async verify(body, res) {
        const isValid = this.authWeb3Service.verifySignature(body.address, body.signature, body.message);
        if (!isValid) {
            throw new Error('Signature verification failed');
        }
        await this.authWeb3Service.updateUser({
            walletAddress: body.address,
            credits: 0,
            isRegister: true
        });
        const token = this.authWeb3Service.generateJwt(body.address);
        res.cookie('access_token', token, { httpOnly: true, sameSite: 'lax' });
        return { success: true, wallet: body.address, token: token };
    }
    logout() {
        return { success: true, message: 'Logged out' };
    }
    me(user) {
        return this.authWeb3Service.getUser(user);
    }
};
exports.AuthWeb3Controller = AuthWeb3Controller;
__decorate([
    (0, common_1.Post)('register'),
    (0, swagger_1.ApiOperation)({ summary: 'Register new user (Admin only)' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.RegisterUserDto]),
    __metadata("design:returntype", Promise)
], AuthWeb3Controller.prototype, "register", null);
__decorate([
    (0, common_1.Post)('login'),
    (0, throttler_1.Throttle)({ default: { limit: 5, ttl: 60000 } }),
    (0, swagger_1.ApiOperation)({ summary: 'Login user' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.LoginUserDto]),
    __metadata("design:returntype", Promise)
], AuthWeb3Controller.prototype, "login", null);
__decorate([
    (0, common_1.Post)('forgot-password'),
    (0, swagger_1.ApiOperation)({ summary: 'Request password reset' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthWeb3Controller.prototype, "forgotPassword", null);
__decorate([
    (0, common_1.Post)('reset-password'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthWeb3Controller.prototype, "resetPassword", null);
__decorate([
    (0, common_1.Get)('nonce'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuthWeb3Controller.prototype, "getNonce", null);
__decorate([
    (0, common_1.Post)('verify'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthWeb3Controller.prototype, "verify", null);
__decorate([
    (0, common_1.Post)('logout'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Object)
], AuthWeb3Controller.prototype, "logout", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('me'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthWeb3Controller.prototype, "me", null);
exports.AuthWeb3Controller = AuthWeb3Controller = __decorate([
    (0, common_1.Controller)('authWeb3'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiTags)('Auth Web3'),
    __metadata("design:paramtypes", [authWeb3_service_1.AuthWeb3Service])
], AuthWeb3Controller);
//# sourceMappingURL=authWeb3.controller.js.map