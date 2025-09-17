import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtStrategy } from './jwt.strategy';
import { UsersModule } from '../users/users.module';
import { EmailService } from '../common/services/email.service';
import { AuditService } from '../common/services/audit.service';
import { AuditLog } from '../common/entities/audit-log.entity';
import { UserWeb3Module } from 'src/userWeb3/userWeb3.module';
import { AuthWeb3Controller } from './authWeb3.controller';
import { AuthWeb3Service } from './authWeb3.service';
import { ConfigModule } from '@nestjs/config';


@Module({
  imports: [
    UserWeb3Module,
    PassportModule,
    TypeOrmModule.forFeature([AuditLog]),
    // ConfigModule.forFeature(googleOauthConfig),
    JwtModule.register({
      secret: 'jwt-secret-key', // Move this to .env in production
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthWeb3Controller], 
  providers: [AuthWeb3Service, JwtStrategy, EmailService, AuditService],
  exports: [AuthWeb3Service],
})
export class AuthWeb3Module {}
