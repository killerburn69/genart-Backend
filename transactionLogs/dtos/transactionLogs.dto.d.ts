export declare class TransactionLogDto {
    id: number;
    paymentType: string;
    txHash: string;
    blockNumber: string;
    amount: number;
    currency: string;
    status: string;
    eventType: string;
    user: string | number;
}
