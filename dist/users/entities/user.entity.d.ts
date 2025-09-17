export declare class User {
    id: number;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: 'user' | 'admin';
    refreshToken: string;
    profilePicture: string;
    resetPasswordToken: string;
    resetPasswordExpires: Date;
    isEmailVerified: boolean;
    emailVerificationToken: string;
    emailVerificationTokenExpires: Date;
}
