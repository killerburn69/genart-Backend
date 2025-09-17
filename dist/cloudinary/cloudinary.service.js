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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CloudinaryService = void 0;
const userWeb3_service_1 = require("../userWeb3/userWeb3.service");
const common_1 = require("@nestjs/common");
const cloudinary_1 = require("cloudinary");
const stream_1 = require("stream");
let CloudinaryService = class CloudinaryService {
    constructor(userWeb3Service) {
        this.userWeb3Service = userWeb3Service;
        cloudinary_1.v2.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
        });
    }
    async uploadImage(filePath, folder = 'genart') {
        try {
            const result = await cloudinary_1.v2.uploader.upload(filePath, {
                folder,
                use_filename: true,
                unique_filename: false,
                overwrite: true,
            });
            return result.secure_url;
        }
        catch (error) {
            console.log('upload');
            throw new Error(error);
        }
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
            const readable = new stream_1.Readable();
            readable.push(buffer);
            readable.push(null);
            readable.pipe(stream);
        });
    }
    async uploadBase64(base64Data, filename, folder = 'genart') {
        return new Promise(async (resolve, reject) => {
            await cloudinary_1.v2.uploader.upload(base64Data, {
                folder,
                public_id: filename.split('.')[0],
                resource_type: 'image',
                format: 'png',
            }, (error, result) => {
                if (error) {
                    console.error('Cloudinary upload error:', error);
                    return reject(error);
                }
                resolve(result.secure_url);
            });
        });
    }
};
exports.CloudinaryService = CloudinaryService;
exports.CloudinaryService = CloudinaryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)((0, common_1.forwardRef)(() => userWeb3_service_1.UserWeb3Service))),
    __metadata("design:paramtypes", [userWeb3_service_1.UserWeb3Service])
], CloudinaryService);
//# sourceMappingURL=cloudinary.service.js.map