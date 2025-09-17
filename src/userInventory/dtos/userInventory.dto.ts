import { ApiProperty } from "@nestjs/swagger";

export class UserInventoryDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: "https://example.com/img1.png" })
  imgOneUrl: string;

  @ApiProperty({ example: "https://example.com/img2.png" })
  imgTwoUrl: string;

  @ApiProperty({ example: "cyberpunk" })
  style: string;

  @ApiProperty({ example: "blend,overlay" })
  combineModes: string;

  @ApiProperty({ example: "https://example.com/final.png" })
  imgFinalUrl: string;

  @ApiProperty({ example: "This is the final generated image" })
  description: string;

  @ApiProperty({ example: "uuid-of-user-or-number-id" })
  userId: string | number; // tuỳ bạn định nghĩa ở UserWeb3Entity
}
