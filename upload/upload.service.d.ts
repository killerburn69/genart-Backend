import { CloudinaryService } from '../common/services/cloudinary.service';
import { UsersService } from '../users/users.service';
import { CitiesService } from '../cities/cities.service';
export declare class UploadService {
    private cloudinaryService;
    private usersService;
    private citiesService;
    constructor(cloudinaryService: CloudinaryService, usersService: UsersService, citiesService: CitiesService);
    uploadImage(file: Express.Multer.File, folder?: string): Promise<string>;
    deleteImage(fileUrl: string): Promise<void>;
    uploadProfilePicture(userId: number, file: Express.Multer.File): Promise<string>;
    uploadCityImage(cityId: number, file: Express.Multer.File): Promise<string>;
}
