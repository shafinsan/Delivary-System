import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Store } from '../store/store.entity';

export enum ParcelType { PARCEL='Parcel', DOCUMENT='Document', FOOD='Food' }
export enum DeliveryType { NORMAL='Normal', EXPRESS='Express', SAMEDAY='Same day' }

@Entity()
export class Parcel {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Store)
  store: Store;

  @Column({ type: 'enum', enum: ParcelType })
  parcelType: ParcelType;

  @Column({ type: 'enum', enum: DeliveryType })
  deliveryType: DeliveryType;

  @Column({ type: 'varchar' })
  customerPhone: string;

  @Column({ type: 'varchar', nullable: true })
  customerSecondaryPhone?: string;

  @Column({ type: 'varchar' })
  customerName: string;

  @Column({ type: 'varchar', nullable: true })
  merchantOrderId?: string;

  @Column({ type: 'varchar' })
  customerAddress: string;

  @Column({ type: 'varchar' })
  deliveryArea: string;

  @Column({ type: 'varchar', nullable: true })
  specialInstruction?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
