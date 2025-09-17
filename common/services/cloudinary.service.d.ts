import { ConfigService } from '@nestjs/config';
export declare class CloudinaryService {
    private configService;
    constructor(configService: ConfigService);
    private initializeCloudinary;
    uploadBuffer(buffer: Buffer, filename: string, folder?: string): Promise<string>;
    uploadFile(file: Express.Multer.File, folder: string): Promise<string>;
    private getTransformation;
    deleteFile(publicId: string): Promise<void>;
}
