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
exports.CloudinaryService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const cloudinary_1 = require("cloudinary");
const PlatformTools_1 = require("typeorm/platform/PlatformTools");
let CloudinaryService = class CloudinaryService {
    constructor(configService) {
        this.configService = configService;
        this.initializeCloudinary();
    }
    initializeCloudinary() {
        const cloudName = this.configService.get('CLOUDINARY_CLOUD_NAME');
        const apiKey = this.configService.get('CLOUDINARY_API_KEY');
        const apiSecret = this.configService.get('CLOUDINARY_API_SECRET');
        if (!cloudName || !apiKey || !apiSecret) {
            console.error('Missing Cloudinary configuration:', {
                cloudName: !!cloudName,
                apiKey: !!apiKey,
                apiSecret: !!apiSecret,
            });
            throw new Error('Cloudinary configuration is incomplete');
        }
        cloudinary_1.v2.config({
            cloud_name: cloudName,
            api_key: apiKey,
            api_secret: apiSecret,
        });
        console.log('Cloudinary configured successfully');
    }
    async uploadBuffer(buffer, filename, folder = 'genart') {
        return new Promise((resolve, reject) => {
            const stream = cloudinary_1.v2.uploader.upload_stream({
                folder,
                public_id: filename.split('.')[0],
                resource_type: 'auto',
                format: 'png',
            }, (error, result) => {
                if (error) {
                    console.error('Cloudinary upload error:', error);
                    return reject(error);
                }
                resolve(result.secure_url);
            });
            const readable = new PlatformTools_1.Readable();
            readable.push(buffer);
            readable.push(null);
            readable.pipe(stream);
        });
    }
    async uploadFile(file, folder) {
        console.log('🚀 ~ CloudinaryService ~ uploadFile ~ file:', {
            originalname: file.originalname,
            mimetype: file.mimetype,
            size: file.size,
            folder,
        });
        const transformation = this.getTransformation(folder);
        return new Promise((resolve, reject) => {
            const uploadOptions = {
                folder,
                resource_type: 'auto',
                transformation,
                public_id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            };
            console.log('Upload options:', uploadOptions);
            const uploadStream = cloudinary_1.v2.uploader.upload_stream(uploadOptions, (error, result) => {
                if (error) {
                    console.error('Cloudinary upload error:', error);
                    return reject(new common_1.InternalServerErrorException(`Upload to Cloudinary failed: ${error.message}`));
                }
                if (!result?.secure_url) {
                    return reject(new common_1.InternalServerErrorException('Upload failed: No URL returned from Cloudinary'));
                }
                console.log('Upload successful:', {
                    public_id: result.public_id,
                    secure_url: result.secure_url,
                });
                resolve(result.secure_url);
            });
            uploadStream.end(file.buffer);
        });
    }
    getTransformation(folder) {
        if (folder === 'avatars') {
            return {
                width: 300,
                height: 300,
                crop: 'fill',
                gravity: 'face',
                quality: 'auto:good',
                fetch_format: 'auto',
            };
        }
        return {
            width: 1000,
            height: 1000,
            crop: 'limit',
            quality: 'auto',
            fetch_format: 'auto',
        };
    }
    async deleteFile(publicId) {
        try {
            await cloudinary_1.v2.uploader.destroy(publicId);
        }
        catch (error) {
            console.error('Error deleting file:', error);
        }
    }
};
exports.CloudinaryService = CloudinaryService;
exports.CloudinaryService = CloudinaryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], CloudinaryService);
//# sourceMappingURL=cloudinary.service.js.map