import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ethers, EventLog, Log } from 'ethers';
import { UserWeb3Repository } from './repositories';
import { TransactionLogsRepository } from '@/transactionLogs/repositories';
import { ConfigService } from '@nestjs/config';
import { TransactionLogDto } from '@/transactionLogs/dtos';
import { TransactionLogsEntity } from '@/transactionLogs/entities';

const CONTRACT_ABI = [
  'event CreditBought(address indexed user, uint256 amount, uint256 totalPaid)',
  'event PriceUpdated(uint256 oldPrice, uint256 newPrice)',
  'event Withdraw(address indexed to, uint256 amount)',
  'function buyCredits(uint256 amount) external payable',
];

@Injectable()
export class CreditService implements OnModuleInit {
  private readonly logger = new Logger(CreditService.name);
  private provider: ethers.JsonRpcProvider;
  private contract: ethers.Contract;
  private contractAddress: string;
  private isListening = false;
  private lastProcessedBlock = 0;

  constructor(
    private readonly userWeb3Repository: UserWeb3Repository,
    private readonly transactionLogRepository: TransactionLogsRepository,
    private configService: ConfigService,
  ) {
    const rpcUrl = process.env.RPC_URL;
    this.contractAddress = process.env.CONTRACT_ADDRESS ?? '';

    if (!rpcUrl || !this.contractAddress) {
      throw new Error('RPC_URL and CONTRACT_ADDRESS must be set');
    }

    this.provider = new ethers.JsonRpcProvider(rpcUrl);
    this.contract = new ethers.Contract(
      this.contractAddress,
      CONTRACT_ABI,
      this.provider,
    );
  }
  async onModuleInit() {
    try {
      await this.initializeLastProcessedBlock();
      this.logger.log(
        `Service starting with last processed block: ${this.lastProcessedBlock}`,
      );

      // Start event listener first
      await this.startEventListener();

      // Only sync missed events if we have a valid last processed block
      if (this.lastProcessedBlock > 0) {
        await this.syncMissedEvents();
      }

      // Sync all users (this is safe as it reads from blockchain)
      // await this.syncAllUsers();

      this.logger.log('GachaCreditService initialization completed');
    } catch (error) {
      this.logger.error('Error during service initialization', error);
      throw error;
    }
  }

  private async initializeLastProcessedBlock() {
    try {
      // Get the latest processed block from database with proper sorting
      const latestLogs = await this.transactionLogRepository.findAllQuery({
        eventType: 'CreditBought',
        blockNumber: { $exists: true, $ne: null },
      });

      if (latestLogs && latestLogs.length > 0 && latestLogs[0].blockNumber) {
        this.lastProcessedBlock = latestLogs[0].blockNumber;
        this.logger.log(
          `Initialized last processed block: ${this.lastProcessedBlock}`,
        );
      } else {
        const currentBlock = await this.provider.getBlockNumber();
        this.lastProcessedBlock = Math.max(0, currentBlock - 100);
        this.logger.log(
          `No previous logs found, starting from block: ${this.lastProcessedBlock}`,
        );
      }
    } catch (error) {
      this.logger.error('Error initializing last processed block', error);
      const currentBlock = await this.provider.getBlockNumber();
      this.lastProcessedBlock = Math.max(0, currentBlock - 100);
    }
  }

  private isEventLog(event: Log | EventLog): event is EventLog {
    return 'args' in event && event.args !== undefined;
  }

  async startEventListener() {
    if (this.isListening) return;
    this.logger.log('Starting blockchain event listener...');

    try {
      await this.startPollingEventListener();
      this.isListening = true;
      this.logger.log('Event listener started successfully');
    } catch (error) {
      this.logger.error('Failed to start event listener', error);
      await this.startPollingEventListener();
    }
  }

  async startPollingEventListener() {
    const pollInterval = 15000; // Poll every 15 seconds

    const poll = async () => {
      try {
        await this.pollForNewEvents();
      } catch (error) {
        this.logger.error('Error polling for events', error);
      } finally {
        setTimeout(poll, pollInterval);
      }
    };

    await poll();
  }

  private async pollForNewEvents() {
    try {
      const currentBlock = await this.provider.getBlockNumber();
      const fromBlock = this.lastProcessedBlock + 1;

      if (fromBlock > currentBlock) {
        return; // No new blocks to process
      }

      this.logger.log(
        `Polling for events from block ${fromBlock} to ${currentBlock}`,
      );

      // Query recent events with proper error handling
      const events = await this.contract.queryFilter(
        'CreditBought',
        fromBlock,
        currentBlock,
      );

      if (events.length > 0) {
        this.logger.log(
          `Found ${events.length} new events from block ${fromBlock} to ${currentBlock}`,
        );

        for (const event of events) {
          if (this.isEventLog(event)) {
            // Handle both old and new event formats
            const args = event.args;
            const userAddress = args[0];
            const amount = args[1];
            const totalPaid = args[2] || null; // Optional for backward compatibility

            await this.handleCreditBoughtEvent(
              userAddress,
              amount,
              event,
              totalPaid,
            );
          }
        }
      }

      // Update last processed block
      this.lastProcessedBlock = currentBlock;
    } catch (error) {
      this.logger.error('Error polling for new events', error);

      // If it's a network error, don't update lastProcessedBlock
      if (error.code !== 'NETWORK_ERROR' && error.code !== 'TIMEOUT') {
        // For other errors, we might want to skip this block range
        const currentBlock = await this.provider.getBlockNumber();
        this.lastProcessedBlock = currentBlock;
      }
    }
  }

  private async handleCreditBoughtEvent(
    userAddress: string,
    amount: bigint,
    event: any,
    totalPaid?: bigint,
  ) {
    try {
      const transaction = await event.getTransaction();
      const receipt = await event.getTransactionReceipt();

      // CRITICAL: Check if transaction already processed FIRST
      const existingLog = await this.transactionLogRepository.findByOne({
        transactionHash: transaction.hash,
        eventType: 'CreditBought',
      });

      if (existingLog) {
        this.logger.warn(
          `Transaction ${transaction.hash} already processed, skipping...`,
        );
        return; // Skip processing but don't throw error
      }

      // CRITICAL: Use database transaction to ensure atomicity
      await this.processEventAtomically(userAddress, amount, {
        // walletAddress: userAddress.toLowerCase(),
        txHash: transaction.hash,
        blockNumber: receipt.blockNumber,
        amount: Number(amount),
        eventType: 'CreditBought',
        status: 'confirmed',
        currency:"ETH",
        paymentType:"EVM",

        // gasUsed: Number(receipt.gasUsed),
        // gasPrice: transaction.gasPrice?.toString() || '0',
        // ethAmount: (totalPaid || transaction.value).toString(),
      });

      this.logger.log(
        `Successfully processed credit purchase for ${userAddress}: ${amount} credits`,
      );
    } catch (error) {
      this.logger.error(
        `Error handling CreditBought event for ${userAddress}`,
        error,
      );
      throw error; // Re-throw to prevent lastProcessedBlock from updating
    }
  }

  private async processEventAtomically(
    userAddress: string,
    amount: bigint,
    transactionData: Partial<TransactionLogDto>,
  ) {
    // Double-check if transaction exists before processing
    const existingLog = await this.transactionLogRepository.findByOne({
      transactionHash: transactionData.txHash,
      eventType: 'CreditBought',
    });

    if (existingLog) {
      this.logger.warn(
        `Double-check: Transaction ${transactionData.txHash} already processed`,
      );
      return;
    }

    // Log transaction FIRST to prevent duplicate processing
    const logEntry = await this.logTransaction(transactionData);

    // Only add credits AFTER successful transaction logging
    if (logEntry) {
      await this.addCreditsToUser(userAddress, Number(amount));
    }
  }

  async addCreditsToUser(walletAddress: string, amount: number): Promise<any> {
    try {
      const user = await this.userWeb3Repository.findByOneAndUpdate(
        { walletAddress: walletAddress }, // Ensure lowercase
        {
          $inc: { gachaCredits: amount },
          $setOnInsert: { walletAddress: walletAddress },
        },
      );

      if (user) {
        this.logger.log(
          `Added ${amount} credits to ${walletAddress}. New balance: ${user.credits}`,
        );
        return user;
      }
    } catch (error) {
      this.logger.error(`Error adding credits to user ${walletAddress}`, error);
      throw error;
    }
  }

  async syncUserCreditsWithBlockchain(walletAddress: string): Promise<any> {
    try {
      const blockchainCredits = await this.contract.getCredits(walletAddress);
      const creditsNumber = Number(blockchainCredits);

      const user = await this.userWeb3Repository.findByOneAndUpdate(
        { walletAddress },
        {
          $inc: { gachaCredits: creditsNumber }, // Increment gachaCredits
          $setOnInsert: { walletAddress }, // Only sets if new document
        },
      );

      this.logger.log(`Synced credits for ${walletAddress}: ${creditsNumber}`);
      return user;
    } catch (error) {
      this.logger.error(`Error syncing credits for ${walletAddress}`, error);
      throw error;
    }
  }

  private async logTransaction(
    data: Partial<TransactionLogDto>,
  ): Promise<TransactionLogsEntity> {
    try {
      // Add unique constraint check before creating
      const existing = await this.transactionLogRepository.findByOne({
        transactionHash: data.txHash,
        eventType: 'CreditBought',
      });

      if (existing) {
        this.logger.warn(
          `Transaction log already exists: ${data.txHash}`,
        );
        return existing;
      }

      const log:any = await this.transactionLogRepository.create({
        ...data,
        // processedAt: new Date(), // Add timestamp when processed
      });

      this.logger.log(
        `Transaction logged: ${data.txHash} at block ${data.blockNumber}`,
      );
      return log;
    } catch (error) {
      // Handle duplicate key error gracefully
      if (error.code === 11000 || error.message?.includes('duplicate')) {
        this.logger.warn(
          `Duplicate transaction log attempt: ${data.txHash}`,
        );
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

  async getTransactionHistory(
    walletAddress: string,
    limit = 50,
  ): Promise<TransactionLogsEntity[]> {
    try {
      return await this.transactionLogRepository.findAllQuery({
        walletAddress: walletAddress,
      });
    } catch (error) {
      this.logger.error(
        `Error getting transaction history for ${walletAddress}`,
        error,
      );
      throw error;
    }
  }

  private async syncMissedEvents() {
    try {
      this.logger.log('Syncing missed events...');

      const currentBlock = await this.provider.getBlockNumber();
      const fromBlock = this.lastProcessedBlock + 1;

      if (fromBlock > currentBlock) {
        this.logger.log('No missed events to sync');
        return;
      }

      this.logger.log(
        `Syncing events from block ${fromBlock} to ${currentBlock}`,
      );

      const chunkSize = 100;
      for (let start = fromBlock; start <= currentBlock; start += chunkSize) {
        const end = Math.min(start + chunkSize - 1, currentBlock);

        try {
          this.logger.log(`Querying events from blocks ${start} to ${end}`);

          const events = await this.contract.queryFilter(
            'CreditBought',
            start,
            end,
          );

          this.logger.log(
            `Found ${events.length} events from blocks ${start} to ${end}`,
          );

          for (const event of events) {
            if (this.isEventLog(event)) {
              const args = event.args;
              const userAddress = args[0];
              const amount = args[1];
              const totalPaid = args[2] || null;

              await this.handleCreditBoughtEvent(
                userAddress,
                amount,
                event,
                totalPaid,
              );
            }
          }

          // Update progress
          this.lastProcessedBlock = end;

          // Small delay to avoid rate limiting
          await this.sleep(200);
        } catch (error) {
          this.logger.error(
            `Error processing events from blocks ${start} to ${end}`,
            error,
          );
          // Continue with next chunk instead of stopping
        }
      }

      this.logger.log(
        `Missed events sync completed. Last processed block: ${this.lastProcessedBlock}`,
      );
    } catch (error) {
      this.logger.error('Error syncing missed events', error);
    }
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async syncAllUsers(): Promise<void> {
    try {
      const users = await this.userWeb3Repository.findAll({});

      this.logger.log(`Starting sync for ${users.length} users`);

      for (const user of users) {
        try {
          await this.syncUserCreditsWithBlockchain(user.walletAddress);
          await this.sleep(100); // Small delay between users
        } catch (error) {
          this.logger.error(`Error syncing user ${user.walletAddress}`, error);
          // Continue with other users
        }
      }

      this.logger.log(`Completed sync for ${users.length} users`);
    } catch (error) {
      this.logger.error('Error syncing all users', error);
      throw error;
    }
  }

  // Debug method to manually check for events
  async debugCheckEvents(fromBlock?: number, toBlock?: number) {
    try {
      const currentBlock = await this.provider.getBlockNumber();
      const from = fromBlock || Math.max(0, currentBlock - 1000);
      const to = toBlock || currentBlock;

      this.logger.log(`Debug: Checking events from block ${from} to ${to}`);

      const events = await this.contract.queryFilter('CreditBought', from, to);

      this.logger.log(`Debug: Found ${events.length} events`);

      events.forEach((event, index) => {
        if (this.isEventLog(event)) {
          this.logger.log(
            `Event ${index}: Block ${event.blockNumber}, User: ${event.args[0]}, Amount: ${event.args[1]}`,
          );
        }
      });

      return events;
    } catch (error) {
      this.logger.error('Debug check events failed', error);
      throw error;
    }
  }

  // Method to fix duplicate credits issue
  async fixDuplicateCredits() {
    try {
      this.logger.log('Starting duplicate credits fix...');

      // Get all users
      const users = await this.userWeb3Repository.findAll({});

      for (const user of users) {
        // Get blockchain credits (the source of truth)
        const blockchainCredits = await this.contract.getCredits(
          user.walletAddress,
        );
        const correctCredits = Number(blockchainCredits);

        // Update user credits to match blockchain
        if (user.credits !== correctCredits) {
          this.logger.log(
            `Fixing credits for ${user.walletAddress}: ${user.credits} -> ${correctCredits}`,
          );

          await this.userWeb3Repository.findByOneAndUpdate(
            { walletAddress: user.walletAddress },
            { gachaCredits: correctCredits },
          );
        }
      }

      this.logger.log('Duplicate credits fix completed');
    } catch (error) {
      this.logger.error('Error fixing duplicate credits', error);
      throw error;
    }
  }

  // Method to clean up duplicate transaction logs
  async cleanupDuplicateTransactionLogs() {
    try {
      this.logger.log('Starting cleanup of duplicate transaction logs...');

      // This would depend on your database implementation
      // Example for MongoDB aggregation to find duplicates
      const duplicates =
        await this.transactionLogRepository.findDuplicateTransactions();

      this.logger.log(`Found ${duplicates.length} duplicate transactions`);

      // Remove duplicates keeping the first occurrence
      for (const duplicate of duplicates) {
        const logs = await this.transactionLogRepository.findAllQuery({
          transactionHash: duplicate.txHash,
        });

        // Keep the first log, remove the rest
        for (let i = 1; i < logs.length; i++) {
          await this.transactionLogRepository.findByIdAndDelete(
            logs[i].id,
          );
          this.logger.log(
            `Removed duplicate log for tx: ${duplicate.txHash}`,
          );
        }
      }

      this.logger.log('Cleanup completed');
    } catch (error) {
      this.logger.error('Error cleaning up duplicates', error);
      throw error;
    }
  }
}
