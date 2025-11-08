import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto';
import * as bcrypt from 'bcryptjs';
import { UserRole, UserStatus } from '../common/enums';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Otp } from './otp.entity';
import { SmsService } from '../shared/sms/sms.service';
import { MailerService } from '../shared/mailer/mailer.service';

@Injectable()
export class AuthService {
  constructor(
    private users: UsersService,
    private jwt: JwtService,
    @InjectRepository(Otp) private otpRepo: Repository<Otp>,
    private sms: SmsService,
    private mailer: MailerService
  ) {}

  private sign(user: { id: string; role: UserRole; phone: string }) {
    return this.jwt.sign({ sub: user.id, role: user.role, phone: user.phone });
  }

  async register(dto: RegisterDto) {
    const exists = await this.users.findByPhone(dto.phone);
    if (exists) throw new BadRequestException('Phone already registered');
    const hash = await bcrypt.hash(dto.password, 10);
    const user = await this.users.save({
      phone: dto.phone,
      email: dto.email || null,
      fullName: dto.fullName,
      passwordHash: hash,
      role: UserRole.MERCHANT,
      status: UserStatus.PENDING,
      thana: dto.thana,
      district: dto.district,
      address: dto.address,
      secondaryPhone: dto.secondaryPhone
    });
    return { id: user.id, status: user.status };
  }

  async login(phone: string, password: string) {
    const user = await this.users.findByPhone(phone);
    if (!user) throw new NotFoundException('User not found');
    if (user.status !== UserStatus.ACTIVE) throw new ForbiddenException('Account not active');
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new ForbiddenException('Invalid credentials');
    const token = this.sign({ id: user.id, role: user.role, phone: user.phone });
    return { access_token: token };
  }

  async sendApproval(userId: string) {
    const user = await this.users.findById(userId);
    if (!user) throw new NotFoundException('User not found');
    const token = this.sign({ id: user.id, role: user.role, phone: user.phone });
    const loginLink = `${process.env.WEB_ORIGIN}/auth/callback?token=${token}`;
    await this.sms.sendSms(user.phone, `Your account is approved. Login: ${loginLink}`);
    if (user.email) {
      await this.mailer.sendMail(
        user.email,
        'Account Approved',
        `<p>Your account is approved.</p><p><a href="${loginLink}">Click to login</a></p>`
      );
    }
    return { ok: true };
  }

  async forgot(phone: string) {
    const user = await this.users.findByPhone(phone);
    if (!user) throw new NotFoundException('User not found');
    if (user.status !== UserStatus.ACTIVE) throw new ForbiddenException('Account not active');
    const code = (Math.floor(100000 + Math.random() * 900000)).toString();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes
    await this.otpRepo.save(this.otpRepo.create({ phone, code, expiresAt }));
    await this.sms.sendSms(phone, `OTP: ${code}. Valid 5 minutes.`);
    return { ok: true };
  }

  async reset(phone: string, code: string, newPassword: string) {
    const record = await this.otpRepo.findOne({ where: { phone, code, consumed: false } });
    if (!record || record.expiresAt < Date.now()) throw new ForbiddenException('Invalid/expired OTP');
    record.consumed = true;
    await this.otpRepo.save(record);
    const user = await this.users.findByPhone(phone);
    if (!user) throw new NotFoundException('User not found');
    const hash = await bcrypt.hash(newPassword, 10);
    user.passwordHash = hash;
    await this.users.save(user);
    return { ok: true };
  }
}
