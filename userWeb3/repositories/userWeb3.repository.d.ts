import { Repository } from 'typeorm';
import { UserWeb3Entity } from '../entities';
export declare class UserWeb3Repository {
    private readonly usersWeb3Model;
    constructor(usersWeb3Model: Repository<UserWeb3Entity>);
    findById(id: number): Promise<UserWeb3Entity | null>;
    findByOne(query: any): Promise<UserWeb3Entity | null>;
    findByIdAndUpdate(id: number, data: any): Promise<import("typeorm").UpdateResult>;
    findByOneAndUpdate(query: any, data: any): Promise<UserWeb3Entity | null>;
    findByIdAndDelete(id: number): Promise<import("typeorm").DeleteResult>;
    findByOneAndDelete(query: any): Promise<import("typeorm").DeleteResult>;
    create(data: any): Promise<UserWeb3Entity[]>;
    findAll(query: any): Promise<UserWeb3Entity[]>;
}
