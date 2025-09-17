import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UserWeb3Entity } from 'src/userWeb3/entities/userWeb3.entity';

@Entity({ name: 'transaction_logs' })
export class TransactionLogsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', default: '' })
  paymentType: string;

  @Column({ type: 'varchar', default: '' })
  txHash: string;

  @Column({ type: 'int', default: 0 })
  blockNumber: number;

  @Column({ type: 'int', default: 0 })
  amount: number;

  @Column({ type: 'varchar', default: '' })
  currency: string;

  @Column({ type: 'varchar', default: '' })
  status: string;

  @Column({ type: 'varchar', default: '' })
  eventType: string;

  @ManyToOne(() => UserWeb3Entity, user => user.userTransactionLogs, {
    nullable: false,
    onDelete: 'CASCADE',
    eager: false,
  })
  @JoinColumn({ name: 'userId' })
  user: UserWeb3Entity;
}
