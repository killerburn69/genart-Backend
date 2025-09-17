import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { JwtService } from '@nestjs/jwt';
import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UserWeb3Repository } from 'src/userWeb3/repositories';
import { AuditService } from 'src/common/services/audit.service';
import { RegisterUserDto } from 'src/userWeb3/dtos';
import { EmailService } from 'src/common/services/email.service';
import { recoverPersonalSignature } from 'eth-sig-util';
import admin from 'src/firebase';

@Injectable()
export class AuthWeb3Service {
  constructor(
    private readonly userWeb3Repository: UserWeb3Repository,
    private readonly jwtService: JwtService,
    private auditService: AuditService,
    private emailService: EmailService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.userWeb3Repository.findByOne(email);
    if (user && (await bcrypt.compare(pass, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async generateTokens(user: any) {
    const payload = { email: user.email, sub: user.id };
    const access_token = this.jwtService.sign(payload, { expiresIn: '15m' });
    const refresh_token = this.jwtService.sign(payload, {
      secret: 'refresh-secret',
      expiresIn: '7d',
    });
    return { access_token, refresh_token };
  }

  async updateRefreshToken(userId: number, refreshToken: string) {
    const hashed = await bcrypt.hash(refreshToken, 10);
    await this.userWeb3Repository.findByIdAndUpdate(userId, {
      refreshToken: hashed,
    });
  }

  async login(email: string, password: string, isLoginFirebase = false) {
    try {
      const user = await this.userWeb3Repository.findByOne({ email: email });
      if (!user) throw new UnauthorizedException('User not found');
      if (isLoginFirebase === false) {
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) throw new UnauthorizedException('Wrong password');
      }

      // Check if email is verified
      if (!user.isRegister) {
        throw new UnauthorizedException(
          'Please verify your email before logging in',
        );
      }

      const tokens = await this.generateTokens(user);
      await this.updateRefreshToken(user.id, tokens.refresh_token);

      // Log successful login
      await this.auditService.log(
        user.id,
        'LOGIN',
        'User',
        user.id,
        'User logged in successfully',
      );

      return {
        data: tokens,
        code: 0,
        message: 'Success',
      };
    } catch (error) {
      throw new Error(error);
    }
  }
  async register(body: RegisterUserDto) {
    try {
      const userExists = await this.userWeb3Repository.findByOne({
        email: body.email,
      });
      if (userExists) {
        throw new UnauthorizedException('Email already in use');
      }
      if (body.confirmPassword !== body.password) {
        throw new UnauthorizedException(
          'password and confirm password are not the same',
        );
      }
      const hashedPassword = await bcrypt.hash(body.password, 10);
      const user = await this.userWeb3Repository.create({
        email: body.email,
        password: hashedPassword,
        credits: 0,
        isRegister: true,
      });

      // Send verification email
      // await this.authService.sendEmailVerification(body.email);

      return {
        message: 'User registered successfully.',
        data: user,
        code: 0,
      };
    } catch (error) {
      throw new Error(error);
    }
  }

  async forgotPassword(email: string): Promise<{ message: string }> {
    const user = await this.userWeb3Repository.findByOne({ email: email });
    if (!user) {
      // Don't reveal if email exists or not for security
      return { message: 'If email exists, reset link has been sent' };
    }

    // Generate reset token
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const hashedOtp = await bcrypt.hash(otp, 10);
    await this.userWeb3Repository.findByIdAndUpdate(user.id, {
      resetPasswordNumber: hashedOtp,
    });
    // Save token to database
    // await this.usersService.update(user.id, {
    //   resetPasswordToken: resetToken,
    //   resetPasswordExpires: resetTokenExpiry,
    // } as any);

    // Send email
    await this.emailService.sendPasswordResetEmail(email, otp);

    return { message: 'If email exists, reset link has been sent' };
  }

  async resetPassword(
    email: string,
    otp: string,
    newPassword: string,
  ): Promise<{ message: string }> {
    // Find user by reset token
    const user = await this.userWeb3Repository.findByOne({ email: email });
    // const user = users.find((u) => u. === token);

    if (!user || !user.resetPasswordNumber) {
      throw new BadRequestException('Invalid or expired reset otp');
    }

    // Hash new password
    const isMatch = await bcrypt.compare(otp, user.resetPasswordNumber);
    if (!isMatch) {
      throw new BadRequestException('Invalid OTP');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update user password and clear reset token
    await this.userWeb3Repository.findByIdAndUpdate(user.id, {
      password: hashedPassword,
      resetPasswordNumber: '',
    } as any);

    // Log password reset
    await this.auditService.log(
      user.id,
      'PASSWORD_RESET',
      'User',
      user.id,
      'Password reset via email',
    );

    return { message: 'Password reset successfully' };
  }

  generateNonce(): string {
    return `Login to Gen Art IO at ${Date.now()}`;
  }
  verifySignature(
    address: string,
    signature: string,
    message: string,
  ): boolean {
    const recovered = recoverPersonalSignature({
      data: message,
      sig: signature,
    });
    return recovered.toLowerCase() === address.toLowerCase();
  }
  generateJwt(wallet: string): string {
    return this.jwtService.sign({ wallet });
  }
  verifyJwt(token: string): { wallet: string } {
    return this.jwtService.verify(token);
  }
  async getUser(user: any) {
    try {
      const res = await this.userWeb3Repository.findById(user.id);
      return {
        data: res,
        code: 0,
        message: 'Success',
      };
    } catch (error) {
      throw new Error(error);
    }
  }
  async updateUser(data: any) {
    try {
      const res = await this.userWeb3Repository.create(data);
      return res;
    } catch (error) {
      throw new Error(error);
    }
  }

  async loginWithFirebase(firebaseToken: string): Promise<any> {
    try {
      //using firebase-admin to validate firebase token and retrieve firebase user data, then extract email to generate jwt
      // Validate Firebase token and retrieve user data
      const firebaseUser = await admin.auth().verifyIdToken(firebaseToken);
      if (!firebaseUser || !firebaseUser.email) {
        throw new HttpException(
          'Invalid Firebase token',
          HttpStatus.UNAUTHORIZED,
        );
      }
      if (!firebaseUser.email_verified) {
        throw new HttpException('Please verify email', HttpStatus.UNAUTHORIZED);
      }
      const user = await this.userWeb3Repository.findByOne({
        email: firebaseUser.email,
      });
      if (!user) {
        // Create a new user with the given email
        // const hashedPassword = await bcrypt.hash(firebaseUser.email, 10);
        await this.userWeb3Repository.create({
          email: firebaseUser.email,
          password: '',
          credits: 0,
          isRegister: true,
        });
      }
      // For Google sign-in, Firebase does not provide a password. Use a placeholder or empty string.
      return await this.login(firebaseUser.email, firebaseUser.email, true);
    } catch (error) {
      throw new HttpException(
        error?.message || 'Server internal error',
        error?.statusCode || HttpStatus.INTERNAL_SERVER_ERROR,
        {
          cause: error?.cause ?? error,
        },
      );
    }
  }
}
