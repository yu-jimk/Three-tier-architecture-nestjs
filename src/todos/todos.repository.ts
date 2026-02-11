import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Todo as PrismaTodo, Prisma } from '../generated/client';
import { Todo } from './entities/todo.entity';

@Injectable()
export class TodosRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async findAll(): Promise<Todo[]> {
    const prismaTodos: PrismaTodo[] = await this.prismaService.todo.findMany({
      orderBy: { id: 'asc' },
    });

    return prismaTodos.map((todo) => this.mapToTodoEntity(todo));
  }

  async findOne(id: string): Promise<Todo> {
    const prismaTodo: PrismaTodo | null =
      await this.prismaService.todo.findUnique({
        where: { id },
      });

    if (!prismaTodo) {
      throw new NotFoundException('Todo not found');
    }

    return this.mapToTodoEntity(prismaTodo);
  }

  async create(data: Todo): Promise<Todo> {
    const prismaTodo: PrismaTodo = await this.prismaService.todo.create({
      data,
    });
    return this.mapToTodoEntity(prismaTodo);
  }

  async update(data: Todo): Promise<Todo> {
    const prismaTodo: PrismaTodo = await this.prismaService.todo.update({
      where: { id: data.id },
      data,
    });
    return this.mapToTodoEntity(prismaTodo);
  }

  async remove(id: string): Promise<Todo> {
    try {
      const prismaTodo: PrismaTodo = await this.prismaService.todo.delete({
        where: { id },
      });
      return this.mapToTodoEntity(prismaTodo);
    } catch (error: unknown) {
      // Prismaの特定のエラーコードをチェックしてNotFoundExceptionをスロー
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Todo not found');
      }
      throw error;
    }
  }

  private mapToTodoEntity(prismaTodo: PrismaTodo): Todo {
    return {
      id: prismaTodo.id,
      title: prismaTodo.title,
      completed: prismaTodo.completed,
      createdAt: prismaTodo.createdAt,
      updatedAt: prismaTodo.updatedAt,
    };
  }
}
