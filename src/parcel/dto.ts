import { IsEnum, IsOptional, IsString } from 'class-validator';
import { DeliveryType, ParcelType } from './parcel.entity';

export class CreateParcelDto {
  @IsString() storeId: string;
  @IsEnum(ParcelType) parcelType: ParcelType;
  @IsEnum(DeliveryType) deliveryType: DeliveryType;
  @IsString() customerPhone: string;
  @IsOptional() @IsString() customerSecondaryPhone?: string;
  @IsString() customerName: string;
  @IsOptional() @IsString() merchantOrderId?: string;
  @IsString() customerAddress: string;
  @IsString() deliveryArea: string;
  @IsOptional() @IsString() specialInstruction?: string;
}
