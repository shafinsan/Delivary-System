import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { UsersModule } from '../users/users.module';
import { AuthModule } from '../auth/auth.module';
import { RolesGuard } from 'src/common/roles/roles.guard';


@Module({
  imports: [UsersModule, AuthModule],
  controllers: [AdminController],
  providers: [RolesGuard]
})
export class AdminModule {}
