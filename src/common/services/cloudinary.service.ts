import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import { Readable } from 'typeorm/platform/PlatformTools';

@Injectable()
export class CloudinaryService {
  constructor(private configService: ConfigService) {
    this.initializeCloudinary();
  }
  private initializeCloudinary() {
    const cloudName = this.configService.get<string>('CLOUDINARY_CLOUD_NAME');
    const apiKey = this.configService.get<string>('CLOUDINARY_API_KEY');
    const apiSecret = this.configService.get<string>('CLOUDINARY_API_SECRET');

    // Validate required configuration
    if (!cloudName || !apiKey || !apiSecret) {
      console.error('Missing Cloudinary configuration:', {
        cloudName: !!cloudName,
        apiKey: !!apiKey,
        apiSecret: !!apiSecret,
      });
      throw new Error('Cloudinary configuration is incomplete');
    }

    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
    });

    console.log('Cloudinary configured successfully');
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
  async uploadFile(file: Express.Multer.File, folder: string): Promise<string> {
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
        resource_type: 'auto' as const,
        transformation,
        // Add unique filename to avoid conflicts
        public_id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };

      console.log('Upload options:', uploadOptions);

      const uploadStream = cloudinary.uploader.upload_stream(
        uploadOptions,
        (error, result) => {
          if (error) {
            console.error('Cloudinary upload error:', error);
            return reject(
              new InternalServerErrorException(
                `Upload to Cloudinary failed: ${error.message}`,
              ),
            );
          }

          if (!result?.secure_url) {
            return reject(
              new InternalServerErrorException(
                'Upload failed: No URL returned from Cloudinary',
              ),
            );
          }

          console.log('Upload successful:', {
            public_id: result.public_id,
            secure_url: result.secure_url,
          });

          resolve(result.secure_url);
        },
      );

      uploadStream.end(file.buffer);
    });
  }

  private getTransformation(folder: string) {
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

  async deleteFile(publicId: string): Promise<void> {
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch (error) {
      console.error('Error deleting file:', error);
    }
  }
}
