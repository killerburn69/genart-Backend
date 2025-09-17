import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserWeb3Controller } from './userWeb3.controller';
import { UserWeb3Service } from './userWeb3.service';
import { UserWeb3Repository } from './repositories';
import { UserWeb3Entity } from './entities';
import { CreditService } from './credits.service';
import { TransactionLogsModule } from '@/transactionLogs/transactionLogs.module';
import { CloudinaryModule } from '@/cloudinary/cloudinary.module';
import { CloudinaryService } from '@/cloudinary/cloudinary.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserWeb3Entity]),
    forwardRef(() => TransactionLogsModule),
    // forwardRef(() => CloudinaryModule),
  ],
  controllers: [UserWeb3Controller],
  providers: [UserWeb3Service, UserWeb3Repository, CreditService,CloudinaryService],
  exports: [UserWeb3Service, UserWeb3Repository, CreditService],
})
export class UserWeb3Module {}
