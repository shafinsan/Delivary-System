import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Parcel } from './parcel.entity';
import { ParcelService } from './parcel.service';
import { ParcelController } from './parcel.controller';
import { Store } from '../store/store.entity';
import { RolesGuard } from 'src/common/roles/roles.guard';


@Module({
  imports: [TypeOrmModule.forFeature([Parcel, Store])],
  providers: [ParcelService, RolesGuard],
  controllers: [ParcelController]
})
export class ParcelModule {}
