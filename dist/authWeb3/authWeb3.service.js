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
exports.AuthWeb3Service = void 0;
const bcrypt = require("bcrypt");
const jwt_1 = require("@nestjs/jwt");
const common_1 = require("@nestjs/common");
const repositories_1 = require("../userWeb3/repositories");
const audit_service_1 = require("../common/services/audit.service");
const email_service_1 = require("../common/services/email.service");
const eth_sig_util_1 = require("eth-sig-util");
const firebase_1 = require("../firebase");
let AuthWeb3Service = class AuthWeb3Service {
    constructor(userWeb3Repository, jwtService, auditService, emailService) {
        this.userWeb3Repository = userWeb3Repository;
        this.jwtService = jwtService;
        this.auditService = auditService;
        this.emailService = emailService;
    }
    async validateUser(email, pass) {
        const user = await this.userWeb3Repository.findByOne(email);
        if (user && (await bcrypt.compare(pass, user.password))) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }
    async generateTokens(user) {
        const payload = { email: user.email, sub: user.id };
        const access_token = this.jwtService.sign(payload, { expiresIn: '15m' });
        const refresh_token = this.jwtService.sign(payload, {
            secret: 'refresh-secret',
            expiresIn: '7d',
        });
        return { access_token, refresh_token };
    }
    async updateRefreshToken(userId, refreshToken) {
        const hashed = await bcrypt.hash(refreshToken, 10);
        await this.userWeb3Repository.findByIdAndUpdate(userId, {
            refreshToken: hashed,
        });
    }
    async login(email, password, isLoginFirebase = false) {
        try {
            const user = await this.userWeb3Repository.findByOne({ email: email });
            if (!user)
                throw new common_1.UnauthorizedException('User not found');
            if (isLoginFirebase === false) {
                const passwordMatch = await bcrypt.compare(password, user.password);
                if (!passwordMatch)
                    throw new common_1.UnauthorizedException('Wrong password');
            }
            if (!user.isRegister) {
                throw new common_1.UnauthorizedException('Please verify your email before logging in');
            }
            const tokens = await this.generateTokens(user);
            await this.updateRefreshToken(user.id, tokens.refresh_token);
            await this.auditService.log(user.id, 'LOGIN', 'User', user.id, 'User logged in successfully');
            return {
                data: tokens,
                code: 0,
                message: 'Success',
            };
        }
        catch (error) {
            throw new Error(error);
        }
    }
    async register(body) {
        try {
            const userExists = await this.userWeb3Repository.findByOne({
                email: body.email,
            });
            if (userExists) {
                throw new common_1.UnauthorizedException('Email already in use');
            }
            if (body.confirmPassword !== body.password) {
                throw new common_1.UnauthorizedException('password and confirm password are not the same');
            }
            const hashedPassword = await bcrypt.hash(body.password, 10);
            const user = await this.userWeb3Repository.create({
                email: body.email,
                password: hashedPassword,
                credits: 0,
                isRegister: true,
            });
            return {
                message: 'User registered successfully.',
                data: user,
                code: 0,
            };
        }
        catch (error) {
            throw new Error(error);
        }
    }
    async forgotPassword(email) {
        const user = await this.userWeb3Repository.findByOne({ email: email });
        if (!user) {
            return { message: 'If email exists, reset link has been sent' };
        }
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        const hashedOtp = await bcrypt.hash(otp, 10);
        await this.userWeb3Repository.findByIdAndUpdate(user.id, {
            resetPasswordNumber: hashedOtp,
        });
        await this.emailService.sendPasswordResetEmail(email, otp);
        return { message: 'If email exists, reset link has been sent' };
    }
    async resetPassword(email, otp, newPassword) {
        const user = await this.userWeb3Repository.findByOne({ email: email });
        if (!user || !user.resetPasswordNumber) {
            throw new common_1.BadRequestException('Invalid or expired reset otp');
        }
        const isMatch = await bcrypt.compare(otp, user.resetPasswordNumber);
        if (!isMatch) {
            throw new common_1.BadRequestException('Invalid OTP');
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await this.userWeb3Repository.findByIdAndUpdate(user.id, {
            password: hashedPassword,
            resetPasswordNumber: '',
        });
        await this.auditService.log(user.id, 'PASSWORD_RESET', 'User', user.id, 'Password reset via email');
        return { message: 'Password reset successfully' };
    }
    generateNonce() {
        return `Login to Gen Art IO at ${Date.now()}`;
    }
    verifySignature(address, signature, message) {
        const recovered = (0, eth_sig_util_1.recoverPersonalSignature)({
            data: message,
            sig: signature,
        });
        return recovered.toLowerCase() === address.toLowerCase();
    }
    generateJwt(wallet) {
        return this.jwtService.sign({ wallet });
    }
    verifyJwt(token) {
        return this.jwtService.verify(token);
    }
    async getUser(user) {
        try {
            const res = await this.userWeb3Repository.findById(user.id);
            return {
                data: res,
                code: 0,
                message: 'Success',
            };
        }
        catch (error) {
            throw new Error(error);
        }
    }
    async updateUser(data) {
        try {
            const res = await this.userWeb3Repository.create(data);
            return res;
        }
        catch (error) {
            throw new Error(error);
        }
    }
    async loginWithFirebase(firebaseToken) {
        try {
            const firebaseUser = await firebase_1.default.auth().verifyIdToken(firebaseToken);
            if (!firebaseUser || !firebaseUser.email) {
                throw new common_1.HttpException('Invalid Firebase token', common_1.HttpStatus.UNAUTHORIZED);
            }
            if (!firebaseUser.email_verified) {
                throw new common_1.HttpException('Please verify email', common_1.HttpStatus.UNAUTHORIZED);
            }
            const user = await this.userWeb3Repository.findByOne({
                email: firebaseUser.email,
            });
            if (!user) {
                await this.userWeb3Repository.create({
                    email: firebaseUser.email,
                    password: '',
                    credits: 0,
                    isRegister: true,
                });
            }
            return await this.login(firebaseUser.email, firebaseUser.email, true);
        }
        catch (error) {
            throw new common_1.HttpException(error?.message || 'Server internal error', error?.statusCode || common_1.HttpStatus.INTERNAL_SERVER_ERROR, {
                cause: error?.cause ?? error,
            });
        }
    }
};
exports.AuthWeb3Service = AuthWeb3Service;
exports.AuthWeb3Service = AuthWeb3Service = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [repositories_1.UserWeb3Repository,
        jwt_1.JwtService,
        audit_service_1.AuditService,
        email_service_1.EmailService])
], AuthWeb3Service);
//# sourceMappingURL=authWeb3.service.js.map