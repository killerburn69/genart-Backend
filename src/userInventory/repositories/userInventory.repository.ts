import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserInventoryEntity } from '../entities';

@Injectable()
export class UserInventoryRepository {
  constructor(
    @InjectRepository(UserInventoryEntity)
    private readonly userInventoryModel: Repository<UserInventoryEntity>,
  ) {}
  async findById(id: number) {
    return await this.userInventoryModel.findOneBy({
      id: id,
    });
  }
  async findByOne(query: any) {
    return await this.userInventoryModel.findOne({
      where: query,
    });
  }
  async findByIdAndUpdate(id: number, data: any) {
    return await this.userInventoryModel.update({ id: id }, data);
  }
  async findByOneAndUpdate(query: any, data: any) {
    return await this.userInventoryModel.update(query, data);
  }
  async findByIdAndDelete(id: number) {
    return await this.userInventoryModel.delete({ id: id });
  }
  async findByOneAndDelete(query: any) {
    return await this.userInventoryModel.delete(query);
  }
}
