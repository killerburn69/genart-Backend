export declare class CreateUserDto {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role?: 'user' | 'admin';
    refreshToken?: string;
    profilePicture?: string;
    isEmailVerified?: boolean;
}
