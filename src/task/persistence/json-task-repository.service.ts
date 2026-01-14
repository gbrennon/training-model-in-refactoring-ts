import { Injectable } from '@nestjs/common';
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { Task } from '../task.entity';
import { v4 as uuidv4 } from 'uuid';
import { TaskRepository } from './task-repository.interface';

@Injectable()
export class JsonTaskRepositoryService implements TaskRepository {
  private readonly dataFilePath = join(process.cwd(), 'data', 'tasks.json');

  constructor() {
    this.ensureDataDirectoryExists();
    this.initializeDataFile();
  }

  private ensureDataDirectoryExists() {
    const dataDir = join(process.cwd(), 'data');
    if (!existsSync(dataDir)) {
      mkdirSync(dataDir);
    }
  }

  private initializeDataFile() {
    if (!existsSync(this.dataFilePath)) {
      writeFileSync(this.dataFilePath, JSON.stringify([]));
    }
  }

  private readTasks(): Task[] {
    const data = readFileSync(this.dataFilePath, 'utf-8');
    return JSON.parse(data);
  }

  private writeTasks(tasks: Task[]): void {
    writeFileSync(this.dataFilePath, JSON.stringify(tasks, null, 2));
  }

  async createTask(createTaskDto: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    const tasks = this.readTasks();
    const newTask: Task = {
      id: uuidv4(),
      ...createTaskDto,
      createdAt: new Date(),
      updatedAt: new Date(),
      completed: false,
    };
    
    tasks.push(newTask);
    this.writeTasks(tasks);
    
    return newTask;
  }

  async getAllTasks(): Promise<Task[]> {
    return this.readTasks();
  }

  async getTaskById(id: string): Promise<Task | null> {
    const tasks = this.readTasks();
    return tasks.find(task => task.id === id) || null;
  }

  async updateTask(id: string, updateTaskDto: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<Task | null> {
    const tasks = this.readTasks();
    const taskIndex = tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
      return null;
    }
    
    const updatedTask: Task = {
      ...tasks[taskIndex],
      ...updateTaskDto,
      updatedAt: new Date(),
    };
    
    tasks[taskIndex] = updatedTask;
    this.writeTasks(tasks);
    
    return updatedTask;
  }

  async deleteTask(id: string): Promise<boolean> {
    const tasks = this.readTasks();
    const initialLength = tasks.length;
    
    const filteredTasks = tasks.filter(task => task.id !== id);
    if (filteredTasks.length === initialLength) {
      return false;
    }
    
    this.writeTasks(filteredTasks);
    return true;
  }
}
