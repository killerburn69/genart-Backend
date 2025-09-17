import { ApiProperty } from "@nestjs/swagger";

export class ResponseType<T> {
  @ApiProperty({ example: 0 })
  code: number;

  @ApiProperty({ example: "Request completed successfully" })
  message: string;

  @ApiProperty()
  data?: T;
}