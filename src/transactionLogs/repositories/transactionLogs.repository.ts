import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TransactionLogsEntity } from '../entities';

@Injectable()
export class TransactionLogsRepository {
  constructor(
    @InjectRepository(TransactionLogsEntity)
    private readonly transactionLogsModel: Repository<TransactionLogsEntity>,
  ) {}

  async findById(id: number) {
    return await this.transactionLogsModel.findOneBy({
      id: id,
    });
  }
  async findByOne(query: any) {
    return await this.transactionLogsModel.findOne({
      where: query,
    });
  }
  async findByIdAndUpdate(id: number, data: any) {
    return await this.transactionLogsModel.update({ id: id }, data);
  }
  async findByOneAndUpdate(query: any, data: any) {
    return await this.transactionLogsModel.update(query, data);
  }
  async findByIdAndDelete(id: number) {
    return await this.transactionLogsModel.delete({ id: id });
  }
  async findByOneAndDelete(query: any) {
    return await this.transactionLogsModel.delete(query);
  }
  async findAllQuery(query:any){
    return await this.transactionLogsModel.find({
        where:query
    })
  }
  async create(data: any) {
    const entity = this.transactionLogsModel.create(data);
    return this.transactionLogsModel.save(entity); // ✅ lưu vào DB
  }

  async findDuplicateTransactions(): Promise<{ txHash: string; count: number }[]> {
    return this.transactionLogsModel
      .createQueryBuilder('tx')
      .select('tx.txHash', 'txHash')
      .addSelect('COUNT(tx.id)', 'count')
      .groupBy('tx.txHash')
      .having('COUNT(tx.id) > 1')
      .getRawMany();
  }
}
