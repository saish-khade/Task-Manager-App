import { createReducer, on } from '@ngrx/store';
import {
  TaskFilter,
  SortConfig,
  SortBy,
  SortOrder,
} from '../../models/filter.model';
import * as FilterActions from '../actions/filter.actions';

export interface FilterState {
  taskFilter: TaskFilter;
  sortConfig: SortConfig;
}

export const initialFilterState: FilterState = {
  taskFilter: {},
  sortConfig: {
    sortBy: SortBy.CREATED_AT,
    sortOrder: SortOrder.DESC,
  },
};

export const filterReducer = createReducer(
  initialFilterState,
  on(FilterActions.setTaskFilter, (state, { filter }) => ({
    ...state,
    taskFilter: filter,
  })),
  on(FilterActions.clearTaskFilter, (state) => ({
    ...state,
    taskFilter: {},
  })),
  on(FilterActions.setSortConfig, (state, { sortConfig }) => ({
    ...state,
    sortConfig,
  }))
);
