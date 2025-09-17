import { Injectable } from "@nestjs/common";
import { UserInventoryRepository } from "./repositories";

@Injectable()
export class UserInventoryService{
    constructor(
        private readonly userInventoryRepository:UserInventoryRepository
    ){}
}