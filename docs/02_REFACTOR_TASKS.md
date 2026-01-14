# Refactor Tasks Project

## Overview

This document explains the refactoring done to the Tasks project to improve separation of concerns and make the codebase more maintainable.

## Changes Made

### 1. Created `persistence` Directory

A new `persistence` directory was created inside the `src/task` directory to house all data-related implementations. This follows the principle of separating business logic from data access concerns.

### 2. Defined `TaskRepository` Interface

Created a `TaskRepository` interface in `src/task/persistence/task-repository.interface.ts` that defines the contract for any task data storage implementations. The interface includes the following CRUD methods:

- `createTask(createTaskDto: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task>`
- `getAllTasks(): Promise<Task[]>`
- `getTaskById(id: string): Promise<Task | null>`
- `updateTask(id: string, updateTaskDto: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<Task | null>`
- `deleteTask(id: string): Promise<boolean>`

### 3. Implemented JSON Task Repository

Created a `JsonTaskRepositoryService` class in `src/task/persistence/json-task-repository.service.ts` that implements the `TaskRepository` interface. This service handles all data operations using JSON files stored in the `data/tasks.json` file.

### 4. Refactored Task Service

Updated the `TaskService` class to depend on the `TaskRepository` interface rather than implementing data operations directly. This makes the service more testable and allows for easier switching between different storage implementations.

### 5. Updated Task Module

Modified the `TaskModule` to provide the repository implementation. The module now registers the `JsonTaskRepositoryService` as a provider and makes it available to the `TaskService`.

## Benefits

- **Separation of Concerns**: Business logic (TaskService) is now separated from data access logic (TaskRepository).
- **Testability**: The service can be easily tested with mock repositories.
- **Flexibility**: Different storage implementations can be swapped without changing the business logic.
- **Maintainability**: The codebase is more organized and easier to understand.

## Future Considerations

- Add more repository implementations (e.g., database repositories)
- Implement unit tests for the repository and service layers
- Add caching mechanisms
- Implement pagination and filtering for the getAllTasks method
