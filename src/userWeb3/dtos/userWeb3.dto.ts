import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class UserWeb3Dto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: '0x1234abcd5678efgh' })
  walletAddress: string;

  @ApiProperty({ example: 'user@example.com' })
  email: string;

  @ApiProperty({ example: 'abcdef' })
  password: string;

  // ❌ Không expose password ra ngoài DTO để bảo mật

  @ApiProperty({ example: false })
  isRegister: boolean;

  @ApiProperty({ example: 100 })
  credits: number;

  @ApiProperty({ example: '2025-09-07T12:34:56.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2025-09-07T12:34:56.000Z' })
  updatedAt: Date;

  @ApiProperty({ example: null })
  deletedAt: Date | null;

  @ApiProperty({ example: 'abcde' })
  resetPasswordNumber: string;

  @ApiProperty({ example: 'abcde' })
  refreshToken: string;

  @ApiProperty()
  claimDate:Date

}

export class RegisterUserDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail({}, { message: 'Email must be valid' })
  email: string;

  @ApiProperty({ example: 'abcdef' })
  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;

  @ApiProperty({ example: 'abcdef' })
  @IsString()
  confirmPassword: string;
}

export class LoginUserDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail({}, { message: 'Email must be valid' })
  email: string;

  @ApiProperty({ example: 'abcdef' })
  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;
}

export class ImageGenDto {
  @ApiProperty({ example: 'https://example.com' })
  @IsString()
  imgLink1: string;

  @ApiProperty({ example: 'https://example.com' })
  @IsString()
  imgLink2: string;

  @ApiProperty({ example: 'Style image you want' })
  @IsString()
  style: string;

  @ApiProperty({example:"Mode of this picture"})
  @IsString()
  mode:string;
}
