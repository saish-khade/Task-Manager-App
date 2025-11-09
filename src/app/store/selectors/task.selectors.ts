import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TaskState, taskAdapter } from '../reducers/task.reducer';
import { Task, TaskPriority, TaskStatus } from '../../models/task.model';
import {
  selectTaskFilter,
  selectSortConfig,
} from '../selectors/filter.selectors';
import { SortBy, SortOrder } from '../../models/filter.model';

export const selectTaskState = createFeatureSelector<TaskState>('tasks');

const { selectAll, selectEntities, selectIds, selectTotal } =
  taskAdapter.getSelectors();

export const selectAllTasks = createSelector(selectTaskState, selectAll);
export const selectTaskEntities = createSelector(
  selectTaskState,
  selectEntities
);
export const selectTaskIds = createSelector(selectTaskState, selectIds);
export const selectTaskTotal = createSelector(selectTaskState, selectTotal);

export const selectTaskLoading = createSelector(
  selectTaskState,
  (state: TaskState) => state.loading
);

export const selectTaskError = createSelector(
  selectTaskState,
  (state: TaskState) => state.error
);

export const selectSelectedTaskId = createSelector(
  selectTaskState,
  (state: TaskState) => state.selectedTaskId
);

export const selectSelectedTask = createSelector(
  selectTaskEntities,
  selectSelectedTaskId,
  (entities, selectedId) => (selectedId ? entities[selectedId] : null)
);

export const selectTasksByProjectId = (projectId: string) =>
  createSelector(selectAllTasks, (tasks: Task[]) =>
    tasks.filter((task) => task.projectId === projectId)
  );

// Filtered and sorted tasks
export const selectFilteredAndSortedTasks = createSelector(
  selectAllTasks,
  selectTaskFilter,
  selectSortConfig,
  (tasks, filter, sortConfig) => {
    let filteredTasks = [...tasks];

    // Apply filters
    if (filter.status) {
      filteredTasks = filteredTasks.filter(
        (task) => task.status === filter.status
      );
    }

    if (filter.priority) {
      filteredTasks = filteredTasks.filter(
        (task) => task.priority === filter.priority
      );
    }

    if (filter.projectId) {
      filteredTasks = filteredTasks.filter(
        (task) => task.projectId === filter.projectId
      );
    }

    if (filter.searchQuery) {
      const query = filter.searchQuery.toLowerCase();
      filteredTasks = filteredTasks.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      );
    }

    // Apply sorting
    filteredTasks.sort((a, b) => {
      let comparison = 0;

      switch (sortConfig.sortBy) {
        case SortBy.TITLE:
          comparison = a.title.localeCompare(b.title);
          break;
        case SortBy.DUE_DATE:
          comparison =
            new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          break;
        case SortBy.PRIORITY:
          const priorityOrder = {
            [TaskPriority.CRITICAL]: 4,
            [TaskPriority.HIGH]: 3,
            [TaskPriority.MEDIUM]: 2,
            [TaskPriority.LOW]: 1,
          };
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
        case SortBy.STATUS:
          const statusOrder = {
            [TaskStatus.NOT_STARTED]: 1,
            [TaskStatus.IN_PROGRESS]: 2,
            [TaskStatus.COMPLETED]: 3,
          };
          comparison = statusOrder[a.status] - statusOrder[b.status];
          break;
        case SortBy.CREATED_AT:
          comparison =
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
      }

      return sortConfig.sortOrder === SortOrder.ASC ? comparison : -comparison;
    });

    return filteredTasks;
  }
);
