import { UploadService } from './upload.service';
export declare class UploadController {
    private uploadService;
    constructor(uploadService: UploadService);
    uploadImage(file: Express.Multer.File): Promise<{
        url: string;
    }>;
    uploadAvatar(file: Express.Multer.File): Promise<{
        url: string;
    }>;
    uploadProfilePicture(userId: string, file: Express.Multer.File): Promise<{
        url: string;
    }>;
    uploadCityImage(cityId: string, file: Express.Multer.File): Promise<{
        url: string;
    }>;
}
