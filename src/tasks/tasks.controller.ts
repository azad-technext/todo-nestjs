import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/generated/prisma/enums';
import { CreateTaskDto } from './dto/create-task.dto';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import * as client from 'src/generated/prisma/client';
import { UpdateTaskDto } from './dto/update-task.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';

@Controller('tasks')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  @Roles(Role.ADMIN, Role.USER, Role.VIEWER)
  findAllTasks() {
    return this.tasksService.findAllTasks();
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.USER, Role.VIEWER)
  findOneTask(@Param('id') id: string) {
    return this.tasksService.findOneTask(id);
  }

  @Post()
  @Roles(Role.ADMIN, Role.USER)
  createTask(@Body() data: CreateTaskDto, @CurrentUser() user: client.User) {
    return this.tasksService.createTask(data, user);
  }

  @Put(':id')
  @Roles(Role.ADMIN, Role.USER)
  updateTask(
    @Param('id') id: string,
    @Body() data: UpdateTaskDto,
    @CurrentUser() user: client.User,
  ) {
    return this.tasksService.updateTask(id, data, user);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  deleteTask(@Param('id') id: string, @CurrentUser() user: client.User) {
    return this.tasksService.deleteTask(id, user);
  }
}
