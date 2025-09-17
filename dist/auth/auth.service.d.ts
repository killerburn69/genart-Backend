import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { EmailService } from '../common/services/email.service';
import { AuditService } from '../common/services/audit.service';
export declare class AuthService {
    private usersService;
    private jwtService;
    private emailService;
    private auditService;
    constructor(usersService: UsersService, jwtService: JwtService, emailService: EmailService, auditService: AuditService);
    validateUser(email: string, pass: string): Promise<any>;
    generateTokens(user: any): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    updateRefreshToken(userId: number, refreshToken: string): Promise<void>;
    login(email: string, password: string): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    refresh(incomingRefreshToken: string): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    forgotPassword(email: string): Promise<{
        message: string;
    }>;
    resetPassword(token: string, newPassword: string): Promise<{
        message: string;
    }>;
    sendEmailVerification(email: string): Promise<{
        message: string;
    }>;
    verifyEmail(token: string): Promise<{
        message: string;
    }>;
}
