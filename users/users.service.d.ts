import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateProfileDto, ChangePasswordDto } from './dto/update-profile.dto';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
export declare class UsersService {
    private readonly userRepository;
    constructor(userRepository: Repository<User>);
    findAll(page?: number, limit?: number): Promise<{
        data: User[];
        total: number;
        page: number;
        lastPage: number;
    }>;
    findOne(id: number): Promise<User | null>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<User>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
    findByEmail(email: string): Promise<User | null>;
    findByRole(role: 'user' | 'admin'): Promise<User[]>;
    create(createUserDto: CreateUserDto): Promise<User>;
    updateProfile(userId: number, updateProfileDto: UpdateProfileDto): Promise<User>;
    changePassword(userId: number, changePasswordDto: ChangePasswordDto): Promise<{
        message: string;
    }>;
}
