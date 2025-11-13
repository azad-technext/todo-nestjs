import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({ example: 'Comment content' })
  @IsString()
  content: string;

  @ApiProperty({ example: 'Task ID' })
  @IsUUID()
  taskId: string;
}
