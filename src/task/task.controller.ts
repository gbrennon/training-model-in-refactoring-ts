import { Controller, Get, Post, Put, Delete, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { TaskService } from './task.service';
import { Task } from './task.entity';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  // Home page moved to root controller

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
