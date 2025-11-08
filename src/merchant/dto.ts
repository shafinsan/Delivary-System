import { IsEmail, IsOptional, IsString } from 'class-validator';

export class UpdateMerchantDto {
  @IsOptional() @IsString() businessName?: string;
  @IsOptional() @IsString() personName?: string;
  @IsOptional() @IsEmail() contactEmail?: string;
  @IsOptional() @IsString() phoneNumber?: string;
}
