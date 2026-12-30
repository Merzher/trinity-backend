import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DealStatus } from '../enums/deal-status.enum';
import { DealParticipant } from './deal-participant.entity';

@Entity('deals')
export class Deal {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index('IDX_deals_onchain_id', { unique: true, where: '"onchain_id" IS NOT NULL' })
  @Column({ name: 'onchain_id', type: 'bigint', nullable: true })
  onchainId!: string | null;

  @Column({ type: 'varchar', length: 140 })
  title!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({ name: 'asset_address', type: 'varchar', length: 128 })
  assetAddress!: string;

  @Column({ name: 'total_amount', type: 'numeric', precision: 20, scale: 7 })
  totalAmount!: string;

  @Column({ type: 'enum', enum: DealStatus, default: DealStatus.DRAFT })
  status!: DealStatus;

  @Column({ name: 'terms_hash', type: 'varchar', length: 128, nullable: true })
  termsHash!: string | null;

  @OneToMany(() => DealParticipant, (participant) => participant.deal, { cascade: false })
  participants!: DealParticipant[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}
