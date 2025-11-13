import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { Role, User } from '@prisma/client';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  async createTask(data: CreateTaskDto, user: User) {
    return this.prisma.task.create({
      data: { ...data, ownerId: user.id },
    });
  }

  async findAllTasks() {
    return this.prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
      include: { owner: true, category: true, comments: true },
    });
  }

  async findOneTask(id: string) {
    return this.prisma.task.findUnique({
      where: { id },
      include: { category: true, comments: true },
    });
  }

  async updateTask(id: string, data: UpdateTaskDto, user: User) {
    const task = await this.findOneTask(id);
    if (!task) {
      throw new Error('Task not found');
    }
    if (user.role === Role.USER && task.ownerId !== user.id) {
      throw new ForbiddenException('You can only update your own tasks');
    }
    return this.prisma.task.update({
      where: { id },
      data: data,
    });
  }

  async deleteTask(id: string, user: User) {
    const task = await this.findOneTask(id);
    if (!task) {
      throw new Error('Task not found');
    }
    if (user.role !== Role.ADMIN) {
      throw new ForbiddenException('Only admins can delete tasks');
    }
    return this.prisma.task.delete({ where: { id } });
  }
}
