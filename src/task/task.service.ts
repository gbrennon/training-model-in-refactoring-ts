import { Injectable, Inject } from '@nestjs/common';
import type { TaskRepository } from './persistence/task-repository.interface';
import { Task } from './task.entity';
import { JsonTaskRepositoryService } from './persistence/json-task-repository.service';

@Injectable()
export class TaskService {
  constructor(@Inject('TaskRepository') private readonly taskRepository: TaskRepository) {}
  
  async createTask(createTaskDto: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    return this.taskRepository.createTask(createTaskDto);
  }

  async getAllTasks(): Promise<Task[]> {
    return this.taskRepository.getAllTasks();
  }

  async getTaskById(id: string): Promise<Task | null> {
    return this.taskRepository.getTaskById(id);
  }

  async updateTask(id: string, updateTaskDto: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<Task | null> {
    return this.taskRepository.updateTask(id, updateTaskDto);
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.taskRepository.deleteTask(id);
  }
}
