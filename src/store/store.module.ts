import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Store } from './store.entity';
import { StoreService } from './store.service';
import { StoreController } from './store.controller';
import { RolesGuard } from 'src/common/roles/roles.guard';


@Module({
  imports: [TypeOrmModule.forFeature([Store])],
  providers: [StoreService, RolesGuard],
  controllers: [StoreController]
})
export class StoreModule {}
