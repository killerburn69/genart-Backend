import { UserWeb3Entity } from "src/userWeb3/entities";

export interface TransactionLog {
  id: number;
  paymentType: string;
  txHash: string;
  blockNumber: string; // vì bạn để @Column("bigint") -> nên sẽ là string khi đọc từ DB
  amount: number;      // bigint cũng sẽ được trả về dạng string
  currency: string;
  status: string;
  eventType: string;
  user: UserWeb3Entity; // hoặc chỉ userId nếu bạn muốn nhẹ hơn
}
