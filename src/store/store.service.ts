import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from './store.entity';

@Injectable()
export class StoreService {
  constructor(@InjectRepository(Store) private repo: Repository<Store>) {}

  create(merchantId: string, dto: Partial<Store>) {
    const s = this.repo.create({ ...dto, merchant: { id: merchantId } as any });
    return this.repo.save(s);
  }

  list(merchantId: string) {
    return this.repo.find({ where: { merchant: { id: merchantId } }, order: { createdAt: 'DESC' } });
  }

  async getOne(merchantId: string, id: string) {
    const s = await this.repo.findOne({ where: { id, merchant: { id: merchantId } } });
    if (!s) throw new NotFoundException();
    return s;
  }

  async update(merchantId: string, id: string, dto: Partial<Store>) {
    const s = await this.getOne(merchantId, id);
    Object.assign(s, dto);
    return this.repo.save(s);
  }

  async remove(merchantId: string, id: string) {
    const s = await this.getOne(merchantId, id);
    await this.repo.remove(s);
    return { ok: true };
  }
}
