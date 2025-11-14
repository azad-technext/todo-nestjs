import { ApiProperty } from '@nestjs/swagger';
import { IsArray } from 'class-validator';

export class UpdateTaskOrderDto {
  @ApiProperty({ example: ['taskId1', 'taskId2', 'taskId3'] })
  @IsArray()
  taskIds: string[]; // array of task IDs in new order
}
