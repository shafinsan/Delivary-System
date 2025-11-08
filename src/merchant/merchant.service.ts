import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MerchantProfile } from './merchant-profile.entity';

@Injectable()
export class MerchantService {
  constructor(@InjectRepository(MerchantProfile) private repo: Repository<MerchantProfile>) {}

  async getOrCreate(userId: string) {
    let profile = await this.repo.findOne({ where: { user: { id: userId } }, relations: ['user'] });
    if (!profile) {
      profile = this.repo.create({ user: { id: userId } as any });
      await this.repo.save(profile);
    }
    return profile;
  }

  async update(userId: string, data: Partial<MerchantProfile>) {
    const profile = await this.getOrCreate(userId);
    Object.assign(profile, data);
    return this.repo.save(profile);
  }
}
