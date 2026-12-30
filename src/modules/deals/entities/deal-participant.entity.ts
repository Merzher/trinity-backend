import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { ParticipantRole } from '../enums/participant-role.enum';
import { Deal } from './deal.entity';

@Entity('deal_participants')
@Unique('UQ_deal_participants_deal_user_role', ['dealId', 'userId', 'role'])
@Index('IDX_deal_participants_deal_id', ['dealId'])
@Index('IDX_deal_participants_user_id', ['userId'])
export class DealParticipant {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'deal_id', type: 'uuid' })
  dealId!: string;

  @ManyToOne(() => Deal, (deal) => deal.participants, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'deal_id' })
  deal!: Deal;

  @Column({ name: 'user_id', type: 'uuid', nullable: true })
  userId!: string | null;

  @Column({ name: 'wallet_address', type: 'varchar', length: 128 })
  walletAddress!: string;

  @Column({ type: 'enum', enum: ParticipantRole })
  role!: ParticipantRole;

  @Column({ name: 'is_primary', type: 'boolean', default: false })
  isPrimary!: boolean;

  @Column({ name: 'invited_at', type: 'timestamptz', nullable: true })
  invitedAt!: Date | null;

  @Column({ name: 'accepted_at', type: 'timestamptz', nullable: true })
  acceptedAt!: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}
