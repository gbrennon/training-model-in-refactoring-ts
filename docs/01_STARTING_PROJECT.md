# Starting Project Documentation

## Overview

This document provides a comprehensive guide to setting up and understanding the NestJS project that implements a CRUD API for a Task entity using JSON files as the database.

## Project Structure

The project follows the standard NestJS structure with the following key components:

- **src/task/****: Contains the Task module implementation
  - **task.entity.ts**: Defines the Task entity structure
  - **task.service.ts**: Implements CRUD operations using JSON file storage
  - **task.controller.ts**: Defines REST API endpoints for task management
  - **task.module.ts**: Configures the Task module

## Setup Instructions

### 1. Create a New Nest Project

First, create a new Nest project in the root of the repository:

```bash
nest new .
```

When prompted, select **yarn** as the package manager.

### 2. Install Dependencies

The project requires the following dependencies:
- `uuid`: For generating unique IDs for tasks

Install them using:

```bash
yarn add uuid
```

### 3. Implement the Task Entity

Create `src/task/task.entity.ts` with the following content:

```typescript
export class Task {
  id: string;
  
  title: string;
  
  description: string;
  
  completed: boolean;
  
  createdAt: Date;
  
  updatedAt: Date;
}
```

### 4. Implement the Task Service

Create `src/task/task.service.ts` to handle CRUD operations using JSON files:

```typescript
import { Injectable } from '@nestjs/common';
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { Task } from './task.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TaskService {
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
```

### 5. Implement the Task Controller

Create `src/task/task.controller.ts` to define REST API endpoints:

```typescript
import { Controller, Get, Post, Put, Delete, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { TaskService } from './task.service';
import { Task } from './task.entity';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post()
  async create(@Body() createTaskDto: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.taskService.createTask(createTaskDto);
  }

  @Get()
  async findAll() {
    return this.taskService.getAllTasks();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.taskService.getTaskById(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateTaskDto: Partial<Omit<Task, 'id' | 'createdAt'>>) {
    return this.taskService.updateTask(id, updateTaskDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    return this.taskService.deleteTask(id);
  }
}
```

### 6. Create the Task Module

Create `src/task/task.module.ts` to configure the Task module:

```typescript
import { Module } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';

@Module({
  controllers: [TaskController],
  providers: [TaskService],
  exports: [TaskService],
})
export class TaskModule {}
```

### 7. Update the App Module

Update `src/app.module.ts` to include the TaskModule:

```typescript
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TaskModule } from './task/task.module';

@Module({
  imports: [TaskModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

### 8. Update the README

Update the README.md to explain that the project stores data in JSON files and document the API endpoints.

## Running the Project

### Development Mode

```bash
yarn run start:dev
```

### Production Mode

```bash
yarn run start:prod
```

## API Endpoints

### Tasks

- **GET** `/tasks` - Get all tasks
- **GET** `/tasks/:id` - Get a task by ID
- **POST** `/tasks` - Create a new task
- **PUT** `/tasks/:id` - Update a task by ID
- **DELETE** `/tasks/:id` - Delete a task by ID

## Data Storage

The application stores data in JSON files located in the `data` directory. This approach provides a simple, file-based database solution that doesn't require any external database services.

## Testing

The project includes unit tests and end-to-end tests. You can run them using:

```bash
# Unit tests
yarn run test

# End-to-end tests
yarn run test:e2e
```

## Conclusion

This project demonstrates how to implement a CRUD API using NestJS with JSON files as the database storage. It's a simple and lightweight solution that doesn't require any external database services, making it easy to set up and deploy.
