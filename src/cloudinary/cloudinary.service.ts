// src/cloudinary/cloudinary.service.ts
import { UserWeb3Service } from '@/userWeb3/userWeb3.service';
import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import { Readable } from 'stream';
@Injectable()
export class CloudinaryService {
  constructor(
    @Inject(forwardRef(() => UserWeb3Service))
    private readonly userWeb3Service:UserWeb3Service

  ) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
  }

  async uploadImage(filePath: string, folder = 'genart'): Promise<string> {
    try {
      const result = await cloudinary.uploader.upload(filePath, {
        folder,
        use_filename: true,
        unique_filename: false,
        overwrite: true,
      });
      return result.secure_url;
    } catch (error) {
      console.log('upload');
      throw new Error(error);
    }
  }

  async uploadBuffer(
    buffer: Buffer,
    filename: string,
    folder = 'genart',
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          public_id: filename.split('.')[0],
          resource_type: 'auto',
          format: 'png',
        },
        (error, result: UploadApiResponse) => {
          if (error) {
            console.error('Cloudinary upload error:', error);
            return reject(error);
          }
          resolve(result.secure_url);
        },
      );

      const readable = new Readable();
      readable.push(buffer);
      readable.push(null); // Signals end of stream
      readable.pipe(stream);
    });
  }
  async uploadBase64(
    base64Data: string,
    filename: string,
    folder = 'genart',
  ): Promise<string> {
    return new Promise(async (resolve, reject) => {
      await cloudinary.uploader.upload(
        base64Data,
        {
          folder,
          public_id: filename.split('.')[0],
          resource_type: 'image',
          format: 'png',
        },
        (error: any, result: any) => {
          if (error) {
            console.error('Cloudinary upload error:', error);
            return reject(error);
          }
          resolve(result.secure_url);
        },
      );
    });
  }
}
