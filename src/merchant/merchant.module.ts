import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MerchantProfile } from './merchant-profile.entity';
import { MerchantService } from './merchant.service';
import { MerchantController } from './merchant.controller';
import { RolesGuard } from 'src/common/roles/roles.guard';


@Module({
  imports: [TypeOrmModule.forFeature([MerchantProfile])],
  providers: [MerchantService, RolesGuard],
  controllers: [MerchantController]
})
export class MerchantModule {}
