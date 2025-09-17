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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("../users/users.service");
const jwt_1 = require("@nestjs/jwt");
const email_service_1 = require("../common/services/email.service");
const audit_service_1 = require("../common/services/audit.service");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
let AuthService = class AuthService {
    constructor(usersService, jwtService, emailService, auditService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.emailService = emailService;
        this.auditService = auditService;
    }
    async validateUser(email, pass) {
        const user = await this.usersService.findByEmail(email);
        if (user && (await bcrypt.compare(pass, user.password))) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }
    async generateTokens(user) {
        const payload = { email: user.email, sub: user.id, role: user.role };
        const access_token = this.jwtService.sign(payload, { expiresIn: '15m' });
        const refresh_token = this.jwtService.sign(payload, {
            secret: 'refresh-secret',
            expiresIn: '7d',
        });
        return { access_token, refresh_token };
    }
    async updateRefreshToken(userId, refreshToken) {
        const hashed = await bcrypt.hash(refreshToken, 10);
        await this.usersService.update(userId, { refreshToken: hashed });
    }
    async login(email, password) {
        const user = await this.usersService.findByEmail(email);
        if (!user)
            throw new common_1.UnauthorizedException('User not found');
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch)
            throw new common_1.UnauthorizedException('Wrong password');
        if (!user.isEmailVerified) {
            throw new common_1.UnauthorizedException('Please verify your email before logging in');
        }
        const tokens = await this.generateTokens(user);
        await this.updateRefreshToken(user.id, tokens.refresh_token);
        await this.auditService.log(user.id, 'LOGIN', 'User', user.id, 'User logged in successfully');
        return tokens;
    }
    async refresh(incomingRefreshToken) {
        try {
            const payload = this.jwtService.verify(incomingRefreshToken, {
                secret: 'refresh-secret',
            });
            const user = await this.usersService.findOne(payload.sub);
            if (!user?.refreshToken) {
                throw new common_1.ForbiddenException('No refresh token stored');
            }
            const isMatch = await bcrypt.compare(incomingRefreshToken, user.refreshToken);
            if (!isMatch) {
                throw new common_1.ForbiddenException('Invalid refresh token');
            }
            const tokens = await this.generateTokens(user);
            await this.updateRefreshToken(user.id, tokens.refresh_token);
            return tokens;
        }
        catch (err) {
            throw new common_1.ForbiddenException('Invalid or expired refresh token');
        }
    }
    async forgotPassword(email) {
        const user = await this.usersService.findByEmail(email);
        if (!user) {
            return { message: 'If email exists, reset link has been sent' };
        }
        const resetToken = crypto.randomBytes(32).toString('hex');
        const resetTokenExpiry = new Date(Date.now() + 15 * 60 * 1000);
        await this.usersService.update(user.id, {
            resetPasswordToken: resetToken,
            resetPasswordExpires: resetTokenExpiry,
        });
        await this.emailService.sendPasswordResetEmail(email, resetToken);
        return { message: 'If email exists, reset link has been sent' };
    }
    async resetPassword(token, newPassword) {
        const users = await this.usersService.findAll();
        const user = users.data.find((u) => u.resetPasswordToken === token);
        if (!user ||
            !user.resetPasswordExpires ||
            user.resetPasswordExpires < new Date()) {
            throw new common_1.BadRequestException('Invalid or expired reset token');
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await this.usersService.update(user.id, {
            password: hashedPassword,
            resetPasswordToken: null,
            resetPasswordExpires: null,
        });
        await this.auditService.log(user.id, 'PASSWORD_RESET', 'User', user.id, 'Password reset via email');
        return { message: 'Password reset successfully' };
    }
    async sendEmailVerification(email) {
        const user = await this.usersService.findByEmail(email);
        if (!user) {
            return { message: 'If email exists, verification link has been sent' };
        }
        if (user.isEmailVerified) {
            return { message: 'Email is already verified' };
        }
        const verificationToken = crypto.randomBytes(32).toString('hex');
        const tokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);
        await this.usersService.update(user.id, {
            emailVerificationToken: verificationToken,
            emailVerificationTokenExpires: tokenExpiry,
        });
        await this.emailService.sendEmailVerification(email, verificationToken);
        return { message: 'Verification email sent' };
    }
    async verifyEmail(token) {
        const users = await this.usersService.findAll();
        const user = users.data.find((u) => u.emailVerificationToken === token);
        if (!user ||
            !user.emailVerificationTokenExpires ||
            user.emailVerificationTokenExpires < new Date()) {
            throw new common_1.BadRequestException('Invalid or expired verification token');
        }
        await this.usersService.update(user.id, {
            isEmailVerified: true,
            emailVerificationToken: null,
            emailVerificationTokenExpires: null,
        });
        return { message: 'Email verified successfully' };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService,
        email_service_1.EmailService,
        audit_service_1.AuditService])
], AuthService);
//# sourceMappingURL=auth.service.js.map