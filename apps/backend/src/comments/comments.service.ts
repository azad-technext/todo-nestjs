import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  create(userId: string, dto: CreateCommentDto) {
    return this.prisma.comments.create({
      data: {
        content: dto.content,
        taskId: dto.taskId,
        userId,
      },
    });
  }

  findAll() {
    return this.prisma.comments.findMany({
      include: {
        user: { select: { id: true, email: true } },
        task: { select: { id: true, title: true } },
      },
    });
  }

  findOne(id: string) {
    return this.prisma.comments.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, email: true } },
        task: { select: { id: true, title: true } },
      },
    });
  }

  update(id: string, userId: string, dto: UpdateCommentDto) {
    // Optional: Ensure only the owner can update their comment
    return this.prisma.comments.update({
      where: { id },
      data: {
        content: dto.content,
      },
    });
  }

  remove(id: string, userId: string) {
    // Allow deletion if admin or comment owner
    return this.prisma.comments.delete({
      where: { id, userId },
    });
  }
}
