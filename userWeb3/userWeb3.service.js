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
exports.UserWeb3Service = void 0;
const common_1 = require("@nestjs/common");
const repositories_1 = require("./repositories");
const genai_1 = require("@google/genai");
const cloudinary_service_1 = require("../cloudinary/cloudinary.service");
let UserWeb3Service = class UserWeb3Service {
    constructor(userWeb3Repository, cloudinaryService) {
        this.userWeb3Repository = userWeb3Repository;
        this.cloudinaryService = cloudinaryService;
        this.ai = new genai_1.GoogleGenAI({});
    }
    async convertImageURLToBase64(link) {
        const responseImage = await fetch(link);
        const imageArrayBuffer = await responseImage.arrayBuffer();
        const base64ImageData = Buffer.from(imageArrayBuffer).toString('base64');
        return base64ImageData;
    }
    async genImage(body) {
        try {
            const base64Image1 = await this.convertImageURLToBase64(body.imgLink1);
            const base64Image2 = await this.convertImageURLToBase64(body.imgLink2);
            const prompt = `Combine 2 picture with style ${body.style}, mode ${body.mode} and show name of this picture`;
            const response = await this.ai.models.generateContent({
                model: 'gemini-2.0-flash-preview-image-generation',
                contents: [
                    {
                        inlineData: {
                            mimeType: 'image/jpeg',
                            data: base64Image1,
                        },
                    },
                    {
                        inlineData: {
                            mimeType: 'image/jpeg',
                            data: base64Image2,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
                config: {
                    responseModalities: [genai_1.Modality.TEXT, genai_1.Modality.IMAGE],
                },
            });
            for (const part of response.candidates[0].content?.parts) {
                if (part.text) {
                    console.log(part.text);
                }
                else if (part.inlineData) {
                    const imageData = part.inlineData.data;
                    const buffer = Buffer.from(imageData, 'base64');
                    const fileName = `NFT_Hero-${Date.now()}`;
                    const url = await this.cloudinaryService.uploadBuffer(buffer, fileName);
                    console.log('🚀 ~ UserWeb3Service ~ genImage ~ url:', url);
                }
            }
            return {
                data: response,
                code: 0,
                message: 'Success',
            };
        }
        catch (error) {
            throw new Error(error);
        }
    }
    async claimRewardDaily(user) {
        try {
            const res = await this.userWeb3Repository.findById(user.userId);
            if (!res || typeof res.credits !== 'number') {
                throw new Error('User not found or credits undefined');
            }
            const now = new Date();
            const today = now.toDateString();
            const lastClaimed = res.claimDate
                ? new Date(res.claimDate).toDateString()
                : '';
            if (res && lastClaimed === today) {
                console.log("Already claimed today");
                throw new Error('Already claimed today');
            }
            const updatedCredits = res.credits + 100;
            await this.userWeb3Repository.findByIdAndUpdate(user.userId, {
                credits: updatedCredits,
            });
            return {
                data: { credits: updatedCredits },
                code: 0,
                message: 'Daily reward claimed successfully',
            };
        }
        catch (error) {
            throw new Error(error?.message || 'Failed to claim daily reward');
        }
    }
};
exports.UserWeb3Service = UserWeb3Service;
exports.UserWeb3Service = UserWeb3Service = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)((0, common_1.forwardRef)(() => cloudinary_service_1.CloudinaryService))),
    __metadata("design:paramtypes", [repositories_1.UserWeb3Repository,
        cloudinary_service_1.CloudinaryService])
], UserWeb3Service);
//# sourceMappingURL=userWeb3.service.js.map