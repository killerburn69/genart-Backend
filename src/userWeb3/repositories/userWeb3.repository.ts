import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserWeb3Entity } from '../entities';

@Injectable()
export class UserWeb3Repository {
  constructor(
    @InjectRepository(UserWeb3Entity)
    private readonly usersWeb3Model: Repository<UserWeb3Entity>,
  ) {}

  async findById(id: number) {
    return await this.usersWeb3Model.findOneBy({
      id: id,
    });
  }
  async findByOne(query: any) {
    return await this.usersWeb3Model.findOne({
      where: query,
    });
  }
  async findByIdAndUpdate(id: number, data: any) {
    return await this.usersWeb3Model.update({ id: id }, data);
  }
  async findByOneAndUpdate(query: any, data: any) {
    const result = await this.usersWeb3Model.findOne({
      where: query,
    });
    if (!result) return null;
    Object.assign(result, data); // merge
    return await this.usersWeb3Model.save(result); // chạy hooks + trả về entity đầy đủ
  }
  async findByIdAndDelete(id: number) {
    return await this.usersWeb3Model.delete({ id: id });
  }
  async findByOneAndDelete(query: any) {
    return await this.usersWeb3Model.delete(query);
  }
  async create(data: any) {
    const entity = this.usersWeb3Model.create(data);
    return this.usersWeb3Model.save(entity); // ✅ lưu vào DB
  }
  async findAll(query) {
    return await this.usersWeb3Model.find({
        where:query
    });
  }
}
