import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Parcel } from './parcel.entity';
import { Store } from '../store/store.entity';

@Injectable()
export class ParcelService {
  constructor(
    @InjectRepository(Parcel) private repo: Repository<Parcel>,
    @InjectRepository(Store) private storeRepo: Repository<Store>
  ) {}

  async create(dto: any) {
    const store = await this.storeRepo.findOne({ where: { id: dto.storeId } });
    const entity = this.repo.create({ ...dto, store });
    return this.repo.save(entity);
  }

  listByMerchant(merchantId: string) {
    return this.repo.createQueryBuilder('p')
      .leftJoinAndSelect('p.store', 's')
      .where('s.merchantId = :merchantId', { merchantId })
      .orderBy('p.createdAt', 'DESC').getMany();
  }

  async customerLookup(phone: string) {
    const last = await this.repo.findOne({ where: { customerPhone: phone }, order: { createdAt: 'DESC' } });
    if (!last) return null;
    return { customerName: last.customerName, customerAddress: last.customerAddress, deliveryArea: last.deliveryArea };
  }
}
