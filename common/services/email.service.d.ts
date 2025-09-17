import { ConfigService } from '@nestjs/config';
export declare class EmailService {
    private configService;
    private transporter;
    constructor(configService: ConfigService);
    sendPasswordResetEmail(email: string, otp: string): Promise<void>;
    sendEmailVerification(email: string, verificationToken: string): Promise<void>;
}
