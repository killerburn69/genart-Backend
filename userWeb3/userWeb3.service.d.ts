import { UserWeb3Repository } from './repositories';
import { ImageGenDto } from './dtos';
import { CloudinaryService } from '@/cloudinary/cloudinary.service';
export declare class UserWeb3Service {
    private readonly userWeb3Repository;
    private readonly cloudinaryService;
    private ai;
    constructor(userWeb3Repository: UserWeb3Repository, cloudinaryService: CloudinaryService);
    convertImageURLToBase64(link: string): Promise<string>;
    genImage(body: ImageGenDto): Promise<{
        data: any;
        code: number;
        message: string;
    }>;
    claimRewardDaily(user: any): Promise<{
        data: {
            credits: number;
        };
        code: number;
        message: string;
    }>;
}
