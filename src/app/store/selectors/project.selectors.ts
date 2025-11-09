import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProjectState, projectAdapter } from '../reducers/project.reducer';

export const selectProjectState =
  createFeatureSelector<ProjectState>('projects');

const { selectAll, selectEntities, selectIds, selectTotal } =
  projectAdapter.getSelectors();

export const selectAllProjects = createSelector(selectProjectState, selectAll);
export const selectProjectEntities = createSelector(
  selectProjectState,
  selectEntities
);
export const selectProjectIds = createSelector(selectProjectState, selectIds);
export const selectProjectTotal = createSelector(
  selectProjectState,
  selectTotal
);

export const selectProjectLoading = createSelector(
  selectProjectState,
  (state: ProjectState) => state.loading
);

export const selectProjectError = createSelector(
  selectProjectState,
  (state: ProjectState) => state.error
);

export const selectSelectedProjectId = createSelector(
  selectProjectState,
  (state: ProjectState) => state.selectedProjectId
);

export const selectSelectedProject = createSelector(
  selectProjectEntities,
  selectSelectedProjectId,
  (entities, selectedId) => (selectedId ? entities[selectedId] : null)
);

export const selectProjectSummaries = createSelector(
  selectProjectState,
  (state: ProjectState) => state.summaries
);

export const selectProjectSummariesLoading = createSelector(
  selectProjectState,
  (state: ProjectState) => state.summariesLoading
);
