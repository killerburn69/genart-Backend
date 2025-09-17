import { UserWeb3Entity } from "src/userWeb3/entities";
export interface TransactionLog {
    id: number;
    paymentType: string;
    txHash: string;
    blockNumber: string;
    amount: number;
    currency: string;
    status: string;
    eventType: string;
    user: UserWeb3Entity;
}
