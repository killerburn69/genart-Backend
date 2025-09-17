import { UserWeb3Entity } from 'src/userWeb3/entities/userWeb3.entity';
export declare class TransactionLogsEntity {
    id: number;
    paymentType: string;
    txHash: string;
    blockNumber: number;
    amount: number;
    currency: string;
    status: string;
    eventType: string;
    user: UserWeb3Entity;
}
