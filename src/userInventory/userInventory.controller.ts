import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { UserInventoryService } from "./userInventory.service";

@Controller("user-inventory")
@ApiTags("User Inventory")
export class UserInventoryController{
    constructor(
        private readonly userInventoryService:UserInventoryService
    ){}
}