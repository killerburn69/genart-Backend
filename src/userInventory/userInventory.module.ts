import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserInventoryController } from "./userInventory.controller";
import { UserInventoryService } from "./userInventory.service";
import { UserInventoryRepository } from "./repositories";
import { UserInventoryEntity } from "./entities";

@Module({
    imports: [TypeOrmModule.forFeature([UserInventoryEntity])],
    controllers: [UserInventoryController],
    providers: [UserInventoryService, UserInventoryRepository],
    exports: [UserInventoryService, UserInventoryRepository],
  })
  export class UserInventoryModule {}