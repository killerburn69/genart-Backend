import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { UserWeb3Repository } from './repositories';
import { GoogleGenAI, Modality } from '@google/genai';
import { ImageGenDto } from './dtos';
import { CloudinaryService } from '@/cloudinary/cloudinary.service';

@Injectable()
export class UserWeb3Service {
  private ai = new GoogleGenAI({});
  constructor(
    private readonly userWeb3Repository: UserWeb3Repository,
    @Inject(forwardRef(() => CloudinaryService))
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async convertImageURLToBase64(link: string) {
    const responseImage = await fetch(link);
    const imageArrayBuffer = await responseImage.arrayBuffer();
    const base64ImageData = Buffer.from(imageArrayBuffer).toString('base64');
    return base64ImageData;
  }
  async genImage(body: ImageGenDto) {
    try {
      const base64Image1 = await this.convertImageURLToBase64(body.imgLink1);
      const base64Image2 = await this.convertImageURLToBase64(body.imgLink2);
      const prompt = `Combine 2 picture with style ${body.style}, mode ${body.mode} and show name of this picture`;
      const response: any = await this.ai.models.generateContent({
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
          responseModalities: [Modality.TEXT, Modality.IMAGE],
          //   systemInstruction:"Taylor Swift"
        },
      });
      for (const part of response.candidates[0].content?.parts) {
        // Based on the part type, either show the text or save the image
        if (part.text) {
          console.log(part.text);
        } else if (part.inlineData) {
          const imageData = part.inlineData.data;
          const buffer = Buffer.from(imageData, 'base64');
          const fileName = `NFT_Hero-${Date.now()}`;
          const url = await this.cloudinaryService.uploadBuffer(
            buffer,
            fileName,
          );
          console.log('🚀 ~ UserWeb3Service ~ genImage ~ url:', url);
        }
      }
      return {
        data: response,
        code: 0,
        message: 'Success',
      };
    } catch (error) {
      throw new Error(error);
    }
  }
  async claimRewardDaily(user: any) {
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
        console.log("Already claimed today")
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
    } catch (error) {
      throw new Error(error?.message || 'Failed to claim daily reward');
    }
  }
}
