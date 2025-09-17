import { UserWeb3Service } from "./userWeb3.service";
import { ImageGenDto } from "./dtos";
export declare class UserWeb3Controller {
    private readonly userWeb3Service;
    constructor(userWeb3Service: UserWeb3Service);
    genAI(body: ImageGenDto): Promise<{
        data: any;
        code: number;
        message: string;
    }>;
    me(user: any): Promise<{
        data: {
            credits: number;
        };
        code: number;
        message: string;
    }>;
}
