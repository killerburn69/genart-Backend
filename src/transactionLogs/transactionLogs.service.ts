import { Injectable } from "@nestjs/common";
import { TransactionLogsRepository } from "./repositories";

@Injectable()
export class TansactionLogsService{
    constructor(
        private readonly transactionLogsRepository: TransactionLogsRepository
    ){}

}