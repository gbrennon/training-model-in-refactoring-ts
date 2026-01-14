import { Module } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';
import { JsonTaskRepositoryService } from './persistence/json-task-repository.service';

@Module({
  controllers: [TaskController],
  providers: [
    TaskService,
    {
      provide: 'TaskRepository',
      useClass: JsonTaskRepositoryService,
    },
  ],
  exports: [TaskService],
})
export class TaskModule {}
