import { createAction, props } from '@ngrx/store';
import { TaskFilter, SortConfig } from '../../models/filter.model';

// Set Task Filter
export const setTaskFilter = createAction(
  '[Filter] Set Task Filter',
  props<{ filter: TaskFilter }>()
);

// Clear Task Filter
export const clearTaskFilter = createAction('[Filter] Clear Task Filter');

// Set Sort Config
export const setSortConfig = createAction(
  '[Filter] Set Sort Config',
  props<{ sortConfig: SortConfig }>()
);
