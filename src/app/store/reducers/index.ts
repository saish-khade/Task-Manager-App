import { ActionReducerMap } from '@ngrx/store';
import { TaskState, taskReducer } from './task.reducer';
import { ProjectState, projectReducer } from './project.reducer';
import { FilterState, filterReducer } from './filter.reducer';

export interface AppState {
  tasks: TaskState;
  projects: ProjectState;
  filters: FilterState;
}

export const reducers: ActionReducerMap<AppState> = {
  tasks: taskReducer,
  projects: projectReducer,
  filters: filterReducer,
};
