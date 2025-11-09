import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import {
  Task,
  CreateTaskDto,
  UpdateTaskDto,
  TaskStatus,
} from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasks: Task[] = [];
  private nextId = 1;
  private readonly STORAGE_KEY = 'task_manager_tasks';
  private readonly NEXT_ID_KEY = 'task_manager_task_next_id';

  constructor() {
    this.loadFromStorage();
    if (this.tasks.length === 0) {
      this.initializeSampleData();
    }
  }

  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      const storedNextId = localStorage.getItem(this.NEXT_ID_KEY);

      if (stored) {
        this.tasks = JSON.parse(stored).map((t: any) => ({
          ...t,
          dueDate: new Date(t.dueDate),
          createdAt: new Date(t.createdAt),
          updatedAt: new Date(t.updatedAt),
        }));
      }

      if (storedNextId) {
        this.nextId = parseInt(storedNextId, 10);
      }
    } catch (error) {
      console.error('Error loading tasks from storage:', error);
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasks));
      localStorage.setItem(this.NEXT_ID_KEY, String(this.nextId));
    } catch (error) {
      console.error('Error saving tasks to storage:', error);
    }
  }

  private initializeSampleData(): void {
    // Initialize with some sample tasks for demonstration
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const sampleTasks: CreateTaskDto[] = [
      {
        title: 'Setup project structure',
        description:
          'Create the initial project structure and configure build tools',
        dueDate: tomorrow,
        priority: 'High' as any,
        projectId: '1',
      },
    ];

    sampleTasks.forEach((dto) => this.createTaskSync(dto));
  }

  private createTaskSync(dto: CreateTaskDto): Task {
    const task: Task = {
      id: String(this.nextId++),
      ...dto,
      status: TaskStatus.NOT_STARTED,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.tasks.push(task);
    this.saveToStorage();
    return task;
  }

  getTasks(): Observable<Task[]> {
    return of([...this.tasks]).pipe(delay(100));
  }

  getTaskById(id: string): Observable<Task | undefined> {
    const task = this.tasks.find((t) => t.id === id);
    return of(task ? { ...task } : undefined).pipe(delay(100));
  }

  getTasksByProjectId(projectId: string): Observable<Task[]> {
    const projectTasks = this.tasks.filter((t) => t.projectId === projectId);
    return of([...projectTasks]).pipe(delay(100));
  }

  createTask(dto: CreateTaskDto): Observable<Task> {
    // Input validation
    if (!dto.title || dto.title.trim().length === 0) {
      return throwError(() => new Error('Task title is required'));
    }

    const task = this.createTaskSync(dto);
    return of({ ...task }).pipe(delay(100));
  }

  updateTask(dto: UpdateTaskDto): Observable<Task> {
    const index = this.tasks.findIndex((t) => t.id === dto.id);

    if (index === -1) {
      return throwError(() => new Error('Task not found'));
    }

    const existingTask = this.tasks[index];
    const updatedTask: Task = {
      ...existingTask,
      ...(dto.title !== undefined && { title: dto.title }),
      ...(dto.description !== undefined && { description: dto.description }),
      ...(dto.dueDate !== undefined && { dueDate: dto.dueDate }),
      ...(dto.priority !== undefined && { priority: dto.priority }),
      ...(dto.status !== undefined && { status: dto.status }),
      ...(dto.projectId !== undefined && { projectId: dto.projectId }),
      updatedAt: new Date(),
    };

    this.tasks[index] = updatedTask;
    this.saveToStorage();
    return of({ ...updatedTask }).pipe(delay(100));
  }

  deleteTask(id: string): Observable<boolean> {
    const index = this.tasks.findIndex((t) => t.id === id);

    if (index === -1) {
      return throwError(() => new Error('Task not found'));
    }

    this.tasks.splice(index, 1);
    this.saveToStorage();
    return of(true).pipe(delay(100));
  }
}
