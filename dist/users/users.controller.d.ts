import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateProfileDto, ChangePasswordDto } from './dto/update-profile.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(page?: number, limit?: number): Promise<{
        data: import("./entities").User[];
        total: number;
        page: number;
        lastPage: number;
    }>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<import("./entities").User>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
    getProfile(req: any): Promise<{
        id: number;
        email: string;
        firstName: string;
        lastName: string;
        role: "user" | "admin";
        profilePicture: string;
        resetPasswordToken: string;
        resetPasswordExpires: Date;
        isEmailVerified: boolean;
        emailVerificationToken: string;
        emailVerificationTokenExpires: Date;
    }>;
    findOne(id: string): Promise<import("./entities").User>;
    updateProfile(req: any, updateProfileDto: UpdateProfileDto): Promise<import("./entities").User>;
    changePassword(req: any, changePasswordDto: ChangePasswordDto): Promise<{
        message: string;
    }>;
}
