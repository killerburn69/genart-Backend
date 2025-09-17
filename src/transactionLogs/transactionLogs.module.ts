import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TransactionLogsController } from "./transactionLogs.controller";
import { TansactionLogsService } from "./transactionLogs.service";
import { TransactionLogsRepository } from "./repositories";
import { TransactionLogsEntity } from "./entities";

@Module({
    imports: [TypeOrmModule.forFeature([TransactionLogsEntity])],
    controllers: [TransactionLogsController],
    providers: [TansactionLogsService, TransactionLogsRepository],
    exports: [TansactionLogsService, TransactionLogsRepository],
  })
  export class TransactionLogsModule {}