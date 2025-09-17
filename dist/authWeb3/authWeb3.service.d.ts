import { JwtService } from '@nestjs/jwt';
import { UserWeb3Repository } from 'src/userWeb3/repositories';
import { AuditService } from 'src/common/services/audit.service';
import { RegisterUserDto } from 'src/userWeb3/dtos';
import { EmailService } from 'src/common/services/email.service';
export declare class AuthWeb3Service {
    private readonly userWeb3Repository;
    private readonly jwtService;
    private auditService;
    private emailService;
    constructor(userWeb3Repository: UserWeb3Repository, jwtService: JwtService, auditService: AuditService, emailService: EmailService);
    validateUser(email: string, pass: string): Promise<any>;
    generateTokens(user: any): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    updateRefreshToken(userId: number, refreshToken: string): Promise<void>;
    login(email: string, password: string, isLoginFirebase?: boolean): Promise<{
        data: {
            access_token: string;
            refresh_token: string;
        };
        code: number;
        message: string;
    }>;
    register(body: RegisterUserDto): Promise<{
        message: string;
        data: import("../userWeb3/entities").UserWeb3Entity[];
        code: number;
    }>;
    forgotPassword(email: string): Promise<{
        message: string;
    }>;
    resetPassword(email: string, otp: string, newPassword: string): Promise<{
        message: string;
    }>;
    generateNonce(): string;
    verifySignature(address: string, signature: string, message: string): boolean;
    generateJwt(wallet: string): string;
    verifyJwt(token: string): {
        wallet: string;
    };
    getUser(user: any): Promise<{
        data: import("../userWeb3/entities").UserWeb3Entity | null;
        code: number;
        message: string;
    }>;
    updateUser(data: any): Promise<import("../userWeb3/entities").UserWeb3Entity[]>;
    loginWithFirebase(firebaseToken: string): Promise<any>;
}
