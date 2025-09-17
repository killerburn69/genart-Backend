import { Repository } from 'typeorm';
import { UserInventoryEntity } from '../entities';
export declare class UserInventoryRepository {
    private readonly userInventoryModel;
    constructor(userInventoryModel: Repository<UserInventoryEntity>);
    findById(id: number): Promise<UserInventoryEntity | null>;
    findByOne(query: any): Promise<UserInventoryEntity | null>;
    findByIdAndUpdate(id: number, data: any): Promise<import("typeorm").UpdateResult>;
    findByOneAndUpdate(query: any, data: any): Promise<import("typeorm").UpdateResult>;
    findByIdAndDelete(id: number): Promise<import("typeorm").DeleteResult>;
    findByOneAndDelete(query: any): Promise<import("typeorm").DeleteResult>;
}
