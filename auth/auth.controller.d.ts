import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
export declare class AuthController {
    private authService;
    private usersService;
    constructor(authService: AuthService, usersService: UsersService);
    register(body: {
        firstName: string;
        lastName: string;
        email: string;
        password: string;
    }): Promise<{
        message: string;
        user: {
            id: number;
            email: string;
            firstName: string;
            lastName: string;
        };
    }>;
    login(body: {
        email: string;
        password: string;
    }): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    refresh(body: {
        refreshToken: string;
    }): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    getMe(user: any): Promise<{
        id: number;
        email: string;
        firstName: string;
        lastName: string;
        role: "user" | "admin";
        profilePicture: string;
        resetPasswordToken: string;
        resetPasswordExpires: Date;
        isEmailVerified: boolean;
        emailVerificationToken: string;
        emailVerificationTokenExpires: Date;
    }>;
    bootstrapAdmin(body: {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
    }): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    forgotPassword(body: {
        email: string;
    }): Promise<{
        message: string;
    }>;
    resetPassword(body: {
        token: string;
        newPassword: string;
    }): Promise<{
        message: string;
    }>;
    sendEmailVerification(body: {
        email: string;
    }): Promise<{
        message: string;
    }>;
    verifyEmail(body: {
        token: string;
    }): Promise<{
        message: string;
    }>;
}
