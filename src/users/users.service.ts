import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { UserRole, UserStatus } from '../common/enums';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  findByPhone(phone: string) {
    return this.repo.findOne({ where: { phone } });
  }
  findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }
  findById(id: string) {
    return this.repo.findOne({ where: { id } });
  }
  save(user: Partial<User>) {
    return this.repo.save(user);
  }

  listMerchants(status?: UserStatus) {
    const where: any = { role: UserRole.MERCHANT };
    if (status) where.status = status;
    return this.repo.find({ where, order: { createdAt: 'DESC' } });
  }

  async createAdminIfNotExists() {
    let admin = await this.repo.findOne({ where: { role: UserRole.ADMIN } });
    if (admin) return;

    const email = process.env.DEFAULT_ADMIN_EMAIL || 'admin@example.com';
    const phone = process.env.DEFAULT_ADMIN_PHONE || '01670319232';
    const pwd = process.env.DEFAULT_ADMIN_PASSWORD || 'Admin123@';
    const name = process.env.DEFAULT_ADMIN_NAME || 'Admin';

    const hash = await bcrypt.hash(pwd, 10);

    admin = this.repo.create({
      email,
      phone,
      fullName: name,
      passwordHash: hash,
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
    });

    await this.repo.save(admin);
  }
}
