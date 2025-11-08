import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString() @IsNotEmpty() fullName: string;
  @IsString() @IsNotEmpty() phone: string;
  @IsOptional() @IsEmail() email?: string;
  @IsString() @MinLength(6) password: string;
  @IsString() thana: string;
  @IsString() district: string;
  @IsOptional() @IsString() address?: string;
  @IsOptional() @IsString() secondaryPhone?: string;
}

export class LoginDto {
  @IsString() phone: string;
  @IsString() password: string;
}

export class ForgotDto {
  @IsString() phone: string;
}

export class ResetDto {
  @IsString() phone: string;
  @IsString() code: string;
  @IsString() @MinLength(6) newPassword: string;
}
