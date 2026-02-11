import { Injectable } from '@nestjs/common';

import { TodosRepository } from './todos.repository';
import { Todo } from './entities/todo.entity';
import { validateBusinessRules } from './validators/todo.validator';

@Injectable()
export class TodosService {
  constructor(private readonly todosRepository: TodosRepository) {}

  async getTodos(): Promise<Todo[]> {
    return await this.todosRepository.findAll();
  }

  async getTodoById(id: string): Promise<Todo> {
    return await this.todosRepository.findOne(id);
  }

  async createTodo(todo: Todo): Promise<Todo> {
    validateBusinessRules(todo);
    return await this.todosRepository.create(todo);
  }

  async updateTodo(todo: Todo): Promise<Todo> {
    validateBusinessRules(todo);
    return await this.todosRepository.update(todo);
  }
  async deleteTodo(id: string): Promise<Todo> {
    return await this.todosRepository.remove(id);
  }
}
