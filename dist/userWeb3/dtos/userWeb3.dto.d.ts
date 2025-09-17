export declare class UserWeb3Dto {
    id: number;
    walletAddress: string;
    email: string;
    password: string;
    isRegister: boolean;
    credits: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    resetPasswordNumber: string;
    refreshToken: string;
    claimDate: Date;
}
export declare class RegisterUserDto {
    email: string;
    password: string;
    confirmPassword: string;
}
export declare class LoginUserDto {
    email: string;
    password: string;
}
export declare class ImageGenDto {
    imgLink1: string;
    imgLink2: string;
    style: string;
    mode: string;
}
