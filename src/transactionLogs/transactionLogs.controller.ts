import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { TansactionLogsService } from "./transactionLogs.service";

@Controller("transaction-logs")
@ApiTags("Transaction Logs")
export class TransactionLogsController{
    constructor(
        private readonly transactionLogsService: TansactionLogsService
    ){}
}