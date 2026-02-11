import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ulid } from 'ulid';

import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './entities/todo.entity';
import { TodoResponseDto } from './dto/todo-response.dto';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Get()
  async findAll(): Promise<TodoResponseDto[]> {
    const todos = await this.todosService.getTodos();
    return todos.map((todo) => new TodoResponseDto(todo));
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<TodoResponseDto> {
    const todo = await this.todosService.getTodoById(id);
    return new TodoResponseDto(todo);
  }

  @Post()
  async create(@Body() createTodoDto: CreateTodoDto): Promise<TodoResponseDto> {
    const now = new Date();

    const domainTodo: Todo = {
      id: ulid(),
      title: createTodoDto.title,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };

    const created = await this.todosService.createTodo(domainTodo);
    return new TodoResponseDto(created);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateTodoDto: UpdateTodoDto,
  ): Promise<TodoResponseDto> {
    const currentTodo = await this.todosService.getTodoById(id);

    const entityTodo: Todo = {
      ...currentTodo,
      title: updateTodoDto.title ?? currentTodo.title,
      completed: updateTodoDto.completed ?? currentTodo.completed,
      updatedAt: new Date(),
    };

    const updated = await this.todosService.updateTodo(entityTodo);
    return new TodoResponseDto(updated);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<TodoResponseDto> {
    const removed = await this.todosService.deleteTodo(id);
    return new TodoResponseDto(removed);
  }
}
