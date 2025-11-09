import { createFeatureSelector, createSelector } from '@ngrx/store';
import { FilterState } from '../reducers/filter.reducer';

export const selectFilterState = createFeatureSelector<FilterState>('filters');

export const selectTaskFilter = createSelector(
  selectFilterState,
  (state: FilterState) => state.taskFilter
);

export const selectSortConfig = createSelector(
  selectFilterState,
  (state: FilterState) => state.sortConfig
);
