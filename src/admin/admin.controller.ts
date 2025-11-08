import {
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  UseGuards,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { AuthService } from '../auth/auth.service';
import { JwtAuthGuard } from '../auth/jwt.guard';

import { UserRole, UserStatus } from '../common/enums';
import { RolesGuard } from 'src/common/roles/roles.guard';
import { Roles } from 'src/common/roles/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Controller('admin/merchants')
export class AdminController {
  constructor(private users: UsersService, private auth: AuthService) {}

  @Get('pending')
  listPending() {
    return this.users.listMerchants(UserStatus.PENDING);
  }

  @Patch(':id/approve')
  async approve(@Param('id') id: string) {
    const user = await this.users.findById(id);
    if (!user) throw new NotFoundException('User not found');
    user.status = UserStatus.ACTIVE;
    await this.users.save(user);
    await this.auth.sendApproval(id);
    return { ok: true };
  }

  @Patch(':id/lock')
  async lock(@Param('id') id: string) {
    const user = await this.users.findById(id);
    if (!user) throw new NotFoundException('User not found');
    user.status = UserStatus.LOCKED;
    await this.users.save(user);
    return { ok: true };
  }

  @Patch(':id/unlock')
  async unlock(@Param('id') id: string) {
    const user = await this.users.findById(id);
    if (!user) throw new NotFoundException('User not found');
    user.status = UserStatus.ACTIVE;
    await this.users.save(user);
    return { ok: true };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const user = await this.users.findById(id);
    if (!user) throw new NotFoundException('User not found');
    // Example soft-action; adjust to your policy
    user.status = UserStatus.LOCKED;
    await this.users.save(user);
    return { ok: true };
  }

  @Get()
  allMerchants() {
    return this.users.listMerchants();
  }
}
