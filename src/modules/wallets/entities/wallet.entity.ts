import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum WalletNetwork {
  STELLAR_TESTNET = 'stellar_testnet',
  STELLAR_MAINNET = 'stellar_mainnet',
  STELLAR_FUTURENET = 'stellar_futurenet',
  STELLAR_LOCAL = 'stellar_local',
}

export enum WalletProvider {
  FREIGHTER = 'freighter',
  ALBEDO = 'albedo',
  X_BULL = 'x_bull',
  LOBSTR = 'lobstr',
  OTHER = 'other',
}

@Entity('wallets')
@Index('IDX_wallets_network_address', ['network', 'address'], { unique: true })
@Index('IDX_wallets_user_id', ['userId'])
export class Wallet {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId!: string;

  @ManyToOne(() => User, (user) => user.wallets, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @Column({ type: 'varchar', length: 128 })
  address!: string;

  @Column({ type: 'enum', enum: WalletNetwork })
  network!: WalletNetwork;

  @Column({ type: 'enum', enum: WalletProvider, default: WalletProvider.OTHER })
  provider!: WalletProvider;

  @Column({ name: 'is_primary', type: 'boolean', default: false })
  isPrimary!: boolean;

  @Column({ type: 'varchar', length: 64, nullable: true })
  label!: string | null;

  @Column({ name: 'last_used_at', type: 'timestamptz', nullable: true })
  lastUsedAt!: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}
