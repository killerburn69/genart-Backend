"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var CreditService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditService = void 0;
const common_1 = require("@nestjs/common");
const ethers_1 = require("ethers");
const repositories_1 = require("./repositories");
const repositories_2 = require("../transactionLogs/repositories");
const config_1 = require("@nestjs/config");
const CONTRACT_ABI = [
    'event CreditBought(address indexed user, uint256 amount, uint256 totalPaid)',
    'event PriceUpdated(uint256 oldPrice, uint256 newPrice)',
    'event Withdraw(address indexed to, uint256 amount)',
    'function buyCredits(uint256 amount) external payable',
];
let CreditService = CreditService_1 = class CreditService {
    constructor(userWeb3Repository, transactionLogRepository, configService) {
        this.userWeb3Repository = userWeb3Repository;
        this.transactionLogRepository = transactionLogRepository;
        this.configService = configService;
        this.logger = new common_1.Logger(CreditService_1.name);
        this.isListening = false;
        this.lastProcessedBlock = 0;
        const rpcUrl = process.env.RPC_URL;
        this.contractAddress = process.env.CONTRACT_ADDRESS ?? '';
        if (!rpcUrl || !this.contractAddress) {
            throw new Error('RPC_URL and CONTRACT_ADDRESS must be set');
        }
        this.provider = new ethers_1.ethers.JsonRpcProvider(rpcUrl);
        this.contract = new ethers_1.ethers.Contract(this.contractAddress, CONTRACT_ABI, this.provider);
    }
    async onModuleInit() {
        try {
            await this.initializeLastProcessedBlock();
            this.logger.log(`Service starting with last processed block: ${this.lastProcessedBlock}`);
            await this.startEventListener();
            if (this.lastProcessedBlock > 0) {
                await this.syncMissedEvents();
            }
            this.logger.log('GachaCreditService initialization completed');
        }
        catch (error) {
            this.logger.error('Error during service initialization', error);
            throw error;
        }
    }
    async initializeLastProcessedBlock() {
        try {
            const latestLogs = await this.transactionLogRepository.findAllQuery({
                eventType: 'CreditBought',
                blockNumber: { $exists: true, $ne: null },
            });
            if (latestLogs && latestLogs.length > 0 && latestLogs[0].blockNumber) {
                this.lastProcessedBlock = latestLogs[0].blockNumber;
                this.logger.log(`Initialized last processed block: ${this.lastProcessedBlock}`);
            }
            else {
                const currentBlock = await this.provider.getBlockNumber();
                this.lastProcessedBlock = Math.max(0, currentBlock - 100);
                this.logger.log(`No previous logs found, starting from block: ${this.lastProcessedBlock}`);
            }
        }
        catch (error) {
            this.logger.error('Error initializing last processed block', error);
            const currentBlock = await this.provider.getBlockNumber();
            this.lastProcessedBlock = Math.max(0, currentBlock - 100);
        }
    }
    isEventLog(event) {
        return 'args' in event && event.args !== undefined;
    }
    async startEventListener() {
        if (this.isListening)
            return;
        this.logger.log('Starting blockchain event listener...');
        try {
            await this.startPollingEventListener();
            this.isListening = true;
            this.logger.log('Event listener started successfully');
        }
        catch (error) {
            this.logger.error('Failed to start event listener', error);
            await this.startPollingEventListener();
        }
    }
    async startPollingEventListener() {
        const pollInterval = 15000;
        const poll = async () => {
            try {
                await this.pollForNewEvents();
            }
            catch (error) {
                this.logger.error('Error polling for events', error);
            }
            finally {
                setTimeout(poll, pollInterval);
            }
        };
        await poll();
    }
    async pollForNewEvents() {
        try {
            const currentBlock = await this.provider.getBlockNumber();
            const fromBlock = this.lastProcessedBlock + 1;
            if (fromBlock > currentBlock) {
                return;
            }
            this.logger.log(`Polling for events from block ${fromBlock} to ${currentBlock}`);
            const events = await this.contract.queryFilter('CreditBought', fromBlock, currentBlock);
            if (events.length > 0) {
                this.logger.log(`Found ${events.length} new events from block ${fromBlock} to ${currentBlock}`);
                for (const event of events) {
                    if (this.isEventLog(event)) {
                        const args = event.args;
                        const userAddress = args[0];
                        const amount = args[1];
                        const totalPaid = args[2] || null;
                        await this.handleCreditBoughtEvent(userAddress, amount, event, totalPaid);
                    }
                }
            }
            this.lastProcessedBlock = currentBlock;
        }
        catch (error) {
            this.logger.error('Error polling for new events', error);
            if (error.code !== 'NETWORK_ERROR' && error.code !== 'TIMEOUT') {
                const currentBlock = await this.provider.getBlockNumber();
                this.lastProcessedBlock = currentBlock;
            }
        }
    }
    async handleCreditBoughtEvent(userAddress, amount, event, totalPaid) {
        try {
            const transaction = await event.getTransaction();
            const receipt = await event.getTransactionReceipt();
            const existingLog = await this.transactionLogRepository.findByOne({
                transactionHash: transaction.hash,
                eventType: 'CreditBought',
            });
            if (existingLog) {
                this.logger.warn(`Transaction ${transaction.hash} already processed, skipping...`);
                return;
            }
            await this.processEventAtomically(userAddress, amount, {
                txHash: transaction.hash,
                blockNumber: receipt.blockNumber,
                amount: Number(amount),
                eventType: 'CreditBought',
                status: 'confirmed',
                currency: "ETH",
                paymentType: "EVM",
            });
            this.logger.log(`Successfully processed credit purchase for ${userAddress}: ${amount} credits`);
        }
        catch (error) {
            this.logger.error(`Error handling CreditBought event for ${userAddress}`, error);
            throw error;
        }
    }
    async processEventAtomically(userAddress, amount, transactionData) {
        const existingLog = await this.transactionLogRepository.findByOne({
            transactionHash: transactionData.txHash,
            eventType: 'CreditBought',
        });
        if (existingLog) {
            this.logger.warn(`Double-check: Transaction ${transactionData.txHash} already processed`);
            return;
        }
        const logEntry = await this.logTransaction(transactionData);
        if (logEntry) {
            await this.addCreditsToUser(userAddress, Number(amount));
        }
    }
    async addCreditsToUser(walletAddress, amount) {
        try {
            const user = await this.userWeb3Repository.findByOneAndUpdate({ walletAddress: walletAddress }, {
                $inc: { gachaCredits: amount },
                $setOnInsert: { walletAddress: walletAddress },
            });
            if (user) {
                this.logger.log(`Added ${amount} credits to ${walletAddress}. New balance: ${user.credits}`);
                return user;
            }
        }
        catch (error) {
            this.logger.error(`Error adding credits to user ${walletAddress}`, error);
            throw error;
        }
    }
    async syncUserCreditsWithBlockchain(walletAddress) {
        try {
            const blockchainCredits = await this.contract.getCredits(walletAddress);
            const creditsNumber = Number(blockchainCredits);
            const user = await this.userWeb3Repository.findByOneAndUpdate({ walletAddress }, {
                $inc: { gachaCredits: creditsNumber },
                $setOnInsert: { walletAddress },
            });
            this.logger.log(`Synced credits for ${walletAddress}: ${creditsNumber}`);
            return user;
        }
        catch (error) {
            this.logger.error(`Error syncing credits for ${walletAddress}`, error);
            throw error;
        }
    }
    async logTransaction(data) {
        try {
            const existing = await this.transactionLogRepository.findByOne({
                transactionHash: data.txHash,
                eventType: 'CreditBought',
            });
            if (existing) {
                this.logger.warn(`Transaction log already exists: ${data.txHash}`);
                return existing;
            }
            const log = await this.transactionLogRepository.create({
                ...data,
            });
            this.logger.log(`Transaction logged: ${data.txHash} at block ${data.blockNumber}`);
            return log;
        }
        catch (error) {
            if (error.code === 11000 || error.message?.includes('duplicate')) {
                this.logger.warn(`Duplicate transaction log attempt: ${data.txHash}`);
                const existing = await this.transactionLogRepository.findByOne({
                    transactionHash: data.txHash,
                    eventType: 'CreditBought',
                });
                if (!existing) {
                    throw error;
                }
                return existing;
            }
            this.logger.error('Error logging transaction', error);
            throw error;
        }
    }
    async getTransactionHistory(walletAddress, limit = 50) {
        try {
            return await this.transactionLogRepository.findAllQuery({
                walletAddress: walletAddress,
            });
        }
        catch (error) {
            this.logger.error(`Error getting transaction history for ${walletAddress}`, error);
            throw error;
        }
    }
    async syncMissedEvents() {
        try {
            this.logger.log('Syncing missed events...');
            const currentBlock = await this.provider.getBlockNumber();
            const fromBlock = this.lastProcessedBlock + 1;
            if (fromBlock > currentBlock) {
                this.logger.log('No missed events to sync');
                return;
            }
            this.logger.log(`Syncing events from block ${fromBlock} to ${currentBlock}`);
            const chunkSize = 100;
            for (let start = fromBlock; start <= currentBlock; start += chunkSize) {
                const end = Math.min(start + chunkSize - 1, currentBlock);
                try {
                    this.logger.log(`Querying events from blocks ${start} to ${end}`);
                    const events = await this.contract.queryFilter('CreditBought', start, end);
                    this.logger.log(`Found ${events.length} events from blocks ${start} to ${end}`);
                    for (const event of events) {
                        if (this.isEventLog(event)) {
                            const args = event.args;
                            const userAddress = args[0];
                            const amount = args[1];
                            const totalPaid = args[2] || null;
                            await this.handleCreditBoughtEvent(userAddress, amount, event, totalPaid);
                        }
                    }
                    this.lastProcessedBlock = end;
                    await this.sleep(200);
                }
                catch (error) {
                    this.logger.error(`Error processing events from blocks ${start} to ${end}`, error);
                }
            }
            this.logger.log(`Missed events sync completed. Last processed block: ${this.lastProcessedBlock}`);
        }
        catch (error) {
            this.logger.error('Error syncing missed events', error);
        }
    }
    sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
    async syncAllUsers() {
        try {
            const users = await this.userWeb3Repository.findAll({});
            this.logger.log(`Starting sync for ${users.length} users`);
            for (const user of users) {
                try {
                    await this.syncUserCreditsWithBlockchain(user.walletAddress);
                    await this.sleep(100);
                }
                catch (error) {
                    this.logger.error(`Error syncing user ${user.walletAddress}`, error);
                }
            }
            this.logger.log(`Completed sync for ${users.length} users`);
        }
        catch (error) {
            this.logger.error('Error syncing all users', error);
            throw error;
        }
    }
    async debugCheckEvents(fromBlock, toBlock) {
        try {
            const currentBlock = await this.provider.getBlockNumber();
            const from = fromBlock || Math.max(0, currentBlock - 1000);
            const to = toBlock || currentBlock;
            this.logger.log(`Debug: Checking events from block ${from} to ${to}`);
            const events = await this.contract.queryFilter('CreditBought', from, to);
            this.logger.log(`Debug: Found ${events.length} events`);
            events.forEach((event, index) => {
                if (this.isEventLog(event)) {
                    this.logger.log(`Event ${index}: Block ${event.blockNumber}, User: ${event.args[0]}, Amount: ${event.args[1]}`);
                }
            });
            return events;
        }
        catch (error) {
            this.logger.error('Debug check events failed', error);
            throw error;
        }
    }
    async fixDuplicateCredits() {
        try {
            this.logger.log('Starting duplicate credits fix...');
            const users = await this.userWeb3Repository.findAll({});
            for (const user of users) {
                const blockchainCredits = await this.contract.getCredits(user.walletAddress);
                const correctCredits = Number(blockchainCredits);
                if (user.credits !== correctCredits) {
                    this.logger.log(`Fixing credits for ${user.walletAddress}: ${user.credits} -> ${correctCredits}`);
                    await this.userWeb3Repository.findByOneAndUpdate({ walletAddress: user.walletAddress }, { gachaCredits: correctCredits });
                }
            }
            this.logger.log('Duplicate credits fix completed');
        }
        catch (error) {
            this.logger.error('Error fixing duplicate credits', error);
            throw error;
        }
    }
    async cleanupDuplicateTransactionLogs() {
        try {
            this.logger.log('Starting cleanup of duplicate transaction logs...');
            const duplicates = await this.transactionLogRepository.findDuplicateTransactions();
            this.logger.log(`Found ${duplicates.length} duplicate transactions`);
            for (const duplicate of duplicates) {
                const logs = await this.transactionLogRepository.findAllQuery({
                    transactionHash: duplicate.txHash,
                });
                for (let i = 1; i < logs.length; i++) {
                    await this.transactionLogRepository.findByIdAndDelete(logs[i].id);
                    this.logger.log(`Removed duplicate log for tx: ${duplicate.txHash}`);
                }
            }
            this.logger.log('Cleanup completed');
        }
        catch (error) {
            this.logger.error('Error cleaning up duplicates', error);
            throw error;
        }
    }
};
exports.CreditService = CreditService;
exports.CreditService = CreditService = CreditService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [repositories_1.UserWeb3Repository,
        repositories_2.TransactionLogsRepository,
        config_1.ConfigService])
], CreditService);
//# sourceMappingURL=credits.service.js.map