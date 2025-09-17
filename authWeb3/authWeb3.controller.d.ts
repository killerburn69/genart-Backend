import { AuthWeb3Service } from './authWeb3.service';
import { LoginUserDto, RegisterUserDto } from 'src/userWeb3/dtos';
export declare class AuthWeb3Controller {
    private readonly authWeb3Service;
    constructor(authWeb3Service: AuthWeb3Service);
    register(body: RegisterUserDto): Promise<{
        message: string;
        data: import("../userWeb3/entities").UserWeb3Entity[];
        code: number;
    }>;
    login(body: LoginUserDto): Promise<{
        data: {
            access_token: string;
            refresh_token: string;
        };
        code: number;
        message: string;
    }>;
    forgotPassword(body: {
        email: string;
    }): Promise<{
        message: string;
    }>;
    resetPassword(body: {
        email: string;
        otp: string;
        newPassword: string;
    }): Promise<{
        message: string;
    }>;
    getNonce(): {
        nonce: string;
    };
    verify(body: {
        address: string;
        signature: string;
        message: string;
    }, res: any): Promise<{
        success: boolean;
        wallet: string;
        token: string;
    }>;
    logout(): {
        success: true;
        message: string;
    };
    me(user: any): Promise<{
        data: import("../userWeb3/entities").UserWeb3Entity | null;
        code: number;
        message: string;
    }>;
}
