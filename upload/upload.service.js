"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadService = void 0;
const common_1 = require("@nestjs/common");
const cloudinary_service_1 = require("../common/services/cloudinary.service");
const users_service_1 = require("../users/users.service");
const cities_service_1 = require("../cities/cities.service");
let UploadService = class UploadService {
    constructor(cloudinaryService, usersService, citiesService) {
        this.cloudinaryService = cloudinaryService;
        this.usersService = usersService;
        this.citiesService = citiesService;
    }
    async uploadImage(file, folder = 'images') {
        const allowedMimeTypes = [
            'image/jpeg',
            'image/png',
            'image/gif',
            'image/webp',
        ];
        if (!allowedMimeTypes.includes(file.mimetype)) {
            throw new common_1.BadRequestException('Only image files are allowed (JPEG, PNG, GIF, WebP)');
        }
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
            throw new common_1.BadRequestException('File size must be less than 5MB');
        }
        return await this.cloudinaryService.uploadFile(file, folder);
    }
    async deleteImage(fileUrl) {
        return await this.cloudinaryService.deleteFile(fileUrl);
    }
    async uploadProfilePicture(userId, file) {
        const user = await this.usersService.findOne(userId);
        if (!user) {
            throw new common_1.NotFoundException(`User with id ${userId} not found`);
        }
        const url = await this.uploadImage(file, 'avatars');
        await this.usersService.update(userId, { profilePicture: url });
        return url;
    }
    async uploadCityImage(cityId, file) {
        const city = await this.citiesService.findOne(cityId);
        if (!city) {
            throw new common_1.NotFoundException('City not found');
        }
        const url = await this.uploadImage(file, 'cities');
        await this.citiesService.update(cityId, { imageUrl: url });
        return url;
    }
};
exports.UploadService = UploadService;
exports.UploadService = UploadService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [cloudinary_service_1.CloudinaryService,
        users_service_1.UsersService,
        cities_service_1.CitiesService])
], UploadService);
//# sourceMappingURL=upload.service.js.map