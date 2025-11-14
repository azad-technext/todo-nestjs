import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role, User } from '@prisma/client';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { ApiTags } from '@nestjs/swagger';
import { ApiOperation } from '@nestjs/swagger';
import { UpdateTaskOrderDto } from './dto/update-tasks-order.dto';

@ApiTags('Tasks')
@Controller('tasks')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  @ApiOperation({ summary: 'Find all tasks' })
  @Roles(Role.ADMIN, Role.USER, Role.VIEWER)
  findAllTasks() {
    return this.tasksService.findAllTasks();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Find one task' })
  @Roles(Role.ADMIN, Role.USER, Role.VIEWER)
  findOneTask(@Param('id') id: string) {
    return this.tasksService.findOneTask(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new task' })
  @Roles(Role.ADMIN, Role.USER)
  createTask(@Body() data: CreateTaskDto, @CurrentUser() user: User) {
    return this.tasksService.createTask(data, user);
  }

  @Patch('reorder')
  @ApiOperation({ summary: 'Update tasks order' })
  @Roles(Role.ADMIN, Role.USER)
  updateTasksOrder(@Body() data: UpdateTaskOrderDto) {
    return this.tasksService.updateTasksOrder(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a task' })
  @Roles(Role.ADMIN, Role.USER)
  updateTask(
    @Param('id') id: string,
    @Body() data: UpdateTaskDto,
    @CurrentUser() user: User,
  ) {
    return this.tasksService.updateTask(id, data, user);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a task' })
  @Roles(Role.ADMIN)
  deleteTask(@Param('id') id: string, @CurrentUser() user: User) {
    return this.tasksService.deleteTask(id, user);
  }
}
