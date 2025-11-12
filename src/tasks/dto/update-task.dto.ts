import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsBoolean } from 'class-validator';

export class UpdateTaskDto {
  @ApiPropertyOptional({ example: 'Task title' })
  @IsString()
  title?: string;

  @ApiPropertyOptional({ example: 'Task description' })
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'Task completed' })
  @IsBoolean()
  completed?: boolean;
}
