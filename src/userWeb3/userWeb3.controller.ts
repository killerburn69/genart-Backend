import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { UserWeb3Service } from "./userWeb3.service";
import { ImageGenDto } from "./dtos";
import { JwtAuthGuard } from "@/auth/jwt-auth.guard";
import { CurrentUser } from "@/auth/decorators/current-user.decorator";

@Controller("user-web3")
@ApiBearerAuth()
@ApiTags("User Web3")
export class UserWeb3Controller{
  

    constructor(
        private readonly userWeb3Service:UserWeb3Service
    ){}
    @Post("gen")
    async genAI(@Body() body:ImageGenDto){
        return this.userWeb3Service.genImage(body)
    }

    @UseGuards(JwtAuthGuard)
    @Get('claim')
    me(@CurrentUser() user: any) {
      return this.userWeb3Service.claimRewardDaily(user)
    }
}