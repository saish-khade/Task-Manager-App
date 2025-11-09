import { TaskPriority, TaskStatus } from './task.model';

export interface TaskFilter {
  status?: TaskStatus;
  priority?: TaskPriority;
  projectId?: string;
  searchQuery?: string;
}

export enum SortBy {
  TITLE = 'title',
  DUE_DATE = 'dueDate',
  PRIORITY = 'priority',
  STATUS = 'status',
  CREATED_AT = 'createdAt',
}

export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

export interface SortConfig {
  sortBy: SortBy;
  sortOrder: SortOrder;
}
