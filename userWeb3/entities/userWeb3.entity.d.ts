import { TransactionLogsEntity } from "src/transactionLogs/entities/transactionLogs.entity";
import { UserInventoryEntity } from "src/userInventory/entities";
export declare class UserWeb3Entity {
    id: number;
    walletAddress: string;
    email: string;
    password: string;
    isRegister: boolean;
    credits: number;
    userInventory: UserInventoryEntity[];
    userTransactionLogs: TransactionLogsEntity[];
    claimDate: Date;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date;
    resetPasswordNumber: string;
    refreshToken: string;
}
