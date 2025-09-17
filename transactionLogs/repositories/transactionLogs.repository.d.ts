import { Repository } from 'typeorm';
import { TransactionLogsEntity } from '../entities';
export declare class TransactionLogsRepository {
    private readonly transactionLogsModel;
    constructor(transactionLogsModel: Repository<TransactionLogsEntity>);
    findById(id: number): Promise<TransactionLogsEntity | null>;
    findByOne(query: any): Promise<TransactionLogsEntity | null>;
    findByIdAndUpdate(id: number, data: any): Promise<import("typeorm").UpdateResult>;
    findByOneAndUpdate(query: any, data: any): Promise<import("typeorm").UpdateResult>;
    findByIdAndDelete(id: number): Promise<import("typeorm").DeleteResult>;
    findByOneAndDelete(query: any): Promise<import("typeorm").DeleteResult>;
    findAllQuery(query: any): Promise<TransactionLogsEntity[]>;
    create(data: any): Promise<TransactionLogsEntity[]>;
    findDuplicateTransactions(): Promise<{
        txHash: string;
        count: number;
    }[]>;
}
