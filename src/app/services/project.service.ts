import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import {
  Project,
  CreateProjectDto,
  UpdateProjectDto,
  ProjectSummary,
} from '../models/project.model';
import { TaskService } from './task.service';
import { map, switchMap } from 'rxjs/operators';
import { TaskStatus } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private projects: Project[] = [];
  private nextId = 1;
  private readonly STORAGE_KEY = 'task_manager_projects';
  private readonly NEXT_ID_KEY = 'task_manager_project_next_id';

  constructor(private taskService: TaskService) {
    this.loadFromStorage();
    if (this.projects.length === 0) {
      this.initializeSampleData();
    }
  }

  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      const storedNextId = localStorage.getItem(this.NEXT_ID_KEY);

      if (stored) {
        this.projects = JSON.parse(stored).map((p: any) => ({
          ...p,
          createdAt: new Date(p.createdAt),
          updatedAt: new Date(p.updatedAt),
        }));
      }

      if (storedNextId) {
        this.nextId = parseInt(storedNextId, 10);
      }
    } catch (error) {
      console.error('Error loading projects from storage:', error);
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.projects));
      localStorage.setItem(this.NEXT_ID_KEY, String(this.nextId));
    } catch (error) {
      console.error('Error saving projects to storage:', error);
    }
  }

  private initializeSampleData(): void {
    const sampleProjects: CreateProjectDto[] = [
      {
        name: 'Angular Task Manager',
        description:
          'Build a comprehensive task management system using Angular and NgRx',
      },
      {
        name: 'Personal Development',
        description: 'Track personal learning and development goals',
      },
    ];

    sampleProjects.forEach((dto) => this.createProjectSync(dto));
  }

  private createProjectSync(dto: CreateProjectDto): Project {
    const project: Project = {
      id: String(this.nextId++),
      ...dto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.projects.push(project);
    this.saveToStorage();
    return project;
  }

  getProjects(): Observable<Project[]> {
    return of([...this.projects]).pipe(delay(100));
  }

  getProjectById(id: string): Observable<Project | undefined> {
    const project = this.projects.find((p) => p.id === id);
    return of(project ? { ...project } : undefined).pipe(delay(100));
  }

  getProjectSummaries(): Observable<ProjectSummary[]> {
    return this.getProjects().pipe(
      switchMap((projects) => {
        return this.taskService.getTasks().pipe(
          map((tasks) => {
            return projects.map((project) => {
              const projectTasks = tasks.filter(
                (t) => t.projectId === project.id
              );

              return {
                project,
                taskCounts: {
                  notStarted: projectTasks.filter(
                    (t) => t.status === TaskStatus.NOT_STARTED
                  ).length,
                  inProgress: projectTasks.filter(
                    (t) => t.status === TaskStatus.IN_PROGRESS
                  ).length,
                  completed: projectTasks.filter(
                    (t) => t.status === TaskStatus.COMPLETED
                  ).length,
                  total: projectTasks.length,
                },
              };
            });
          })
        );
      })
    );
  }

  createProject(dto: CreateProjectDto): Observable<Project> {
    // Input validation
    if (!dto.name || dto.name.trim().length === 0) {
      return throwError(() => new Error('Project name is required'));
    }

    const project = this.createProjectSync(dto);
    return of({ ...project }).pipe(delay(100));
  }

  updateProject(dto: UpdateProjectDto): Observable<Project> {
    const index = this.projects.findIndex((p) => p.id === dto.id);

    if (index === -1) {
      return throwError(() => new Error('Project not found'));
    }

    const existingProject = this.projects[index];
    const updatedProject: Project = {
      ...existingProject,
      ...(dto.name !== undefined && { name: dto.name }),
      ...(dto.description !== undefined && { description: dto.description }),
      updatedAt: new Date(),
    };

    this.projects[index] = updatedProject;
    this.saveToStorage();
    return of({ ...updatedProject }).pipe(delay(100));
  }

  deleteProject(id: string): Observable<boolean> {
    const index = this.projects.findIndex((p) => p.id === id);

    if (index === -1) {
      return throwError(() => new Error('Project not found'));
    }

    this.projects.splice(index, 1);
    this.saveToStorage();
    return of(true).pipe(delay(100));
  }
}
