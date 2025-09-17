import { UserWeb3Entity } from "src/userWeb3/entities";

export interface UserInventory {
  id: number;
  imgOneUrl: string;
  imgTwoUrl: string;
  style: string;
  combineModes: string;
  imgFinalUrl: string;
  description: string;
  user: UserWeb3Entity; // hoặc string nếu bạn chỉ muốn userId
}
