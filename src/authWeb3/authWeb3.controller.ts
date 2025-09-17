import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthWeb3Service } from './authWeb3.service';
import { LoginUserDto, RegisterUserDto } from 'src/userWeb3/dtos';
import { UserWeb3Repository } from 'src/userWeb3/repositories';
import * as bcrypt from 'bcrypt';
import { UserWeb3Service } from 'src/userWeb3/userWeb3.service';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { JwtAuthGuard } from './jwt.auth.guard';



@Controller('authWeb3')
@ApiBearerAuth()
@ApiTags('Auth Web3')
export class AuthWeb3Controller {
  constructor(private readonly authWeb3Service: AuthWeb3Service) {}

  @Post('register')
//   @UseGuards(JwtAuthGuard)
//   @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Register new user (Admin only)' })
  async register(
    @Body()
    body: RegisterUserDto,
  ) {
    return this.authWeb3Service.register(body);
  }

  @Post('login')
  @Throttle({ default: { limit: 5, ttl: 60000 } }) // 5 attempts per minute
  @ApiOperation({ summary: 'Login user' })
  async login(@Body() body: LoginUserDto) {
    return this.authWeb3Service.login(body.email, body.password, false);
  }

  @Post('forgot-password')
  @ApiOperation({ summary: 'Request password reset' })
  async forgotPassword(@Body() body: { email: string }) {
    return this.authWeb3Service.forgotPassword(body.email);
  }

  @Post('reset-password')
  async resetPassword(
    @Body() body: { email: string; otp: string; newPassword: string },
  ) {
    return this.authWeb3Service.resetPassword(
      body.email,
      body.otp,
      body.newPassword,
    );
  }
  @Get('nonce')
  getNonce() {
    const nonce = this.authWeb3Service.generateNonce();
    return { nonce };
  }

  @Post('verify')
  async verify(
    @Body() body: { address: string; signature: string; message: string },
    @Res({ passthrough: true }) res: any,
  ) {
    const isValid = this.authWeb3Service.verifySignature(
      body.address,
      body.signature,
      body.message,
    );
    if (!isValid) {
      throw new Error('Signature verification failed');
    }
    await this.authWeb3Service.updateUser({
        walletAddress:body.address,
        credits:0,
        isRegister:true
    })
    const token = this.authWeb3Service.generateJwt(body.address);
    res.cookie('access_token', token, { httpOnly: true, sameSite: 'lax' });
    return { success: true, wallet: body.address, token: token };
  }

  @Post('logout')
  logout(): { success: true; message: string } {
    // Optional: blacklist token nếu bạn dùng Redis hoặc token revocation strategy
    return { success: true, message: 'Logged out' };
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  me(@CurrentUser() user: any) {
    return this.authWeb3Service.getUser(user)
  }
}
