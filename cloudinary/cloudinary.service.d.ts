import { UserWeb3Service } from '@/userWeb3/userWeb3.service';
export declare class CloudinaryService {
    private readonly userWeb3Service;
    constructor(userWeb3Service: UserWeb3Service);
    uploadImage(filePath: string, folder?: string): Promise<string>;
    uploadBuffer(buffer: Buffer, filename: string, folder?: string): Promise<string>;
    uploadBase64(base64Data: string, filename: string, folder?: string): Promise<string>;
}
