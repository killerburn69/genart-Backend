// src/cloudinary/cloudinary.module.ts
import { forwardRef, Module } from '@nestjs/common';
import { UploadController } from './upload.controller';
import { CloudinaryService } from '@/common/services/cloudinary.service';
import { UserWeb3Module } from '@/userWeb3/userWeb3.module';

@Module({
  imports:[
    forwardRef(()=>UserWeb3Module)
  ],
  controllers: [UploadController],
  providers: [CloudinaryService],
  exports: [CloudinaryService],
})
export class CloudinaryModule {}
