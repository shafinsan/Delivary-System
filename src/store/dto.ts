import { IsOptional, IsString } from 'class-validator';

export class CreateStoreDto {
  @IsString() businessName: string;
  @IsString() businessAddress: string;
  @IsString() phone: string;
  @IsOptional() @IsString() email?: string;
  @IsOptional() @IsString() facebookPage?: string;
}
