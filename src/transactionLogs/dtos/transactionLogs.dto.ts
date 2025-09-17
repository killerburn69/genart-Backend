import { ApiProperty } from '@nestjs/swagger';

export class TransactionLogDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'credit_card' })
  paymentType: string;

  @ApiProperty({ example: '0xabc123def456...' })
  txHash: string;

  @ApiProperty({ example: '12345678', description: 'Block number (bigint, trả về string)' })
  blockNumber: string;

  @ApiProperty({ example: '5000000000000000000', description: 'Số lượng token/tiền (bigint, trả về string)' })
  amount: number;

  @ApiProperty({ example: 'ETH' })
  currency: string;

  @ApiProperty({ example: 'success' })
  status: string;

  @ApiProperty({ example: 'TRANSFER' })
  eventType: string;

  @ApiProperty({ example: 'uuid-or-id-of-user', description: 'ID của user (FK tới UserWeb3Entity)' })
  user: string | number;
}
