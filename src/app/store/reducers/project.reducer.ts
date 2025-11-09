import { createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { Project, ProjectSummary } from '../../models/project.model';
import * as ProjectActions from '../actions/project.actions';

export interface ProjectState extends EntityState<Project> {
  selectedProjectId: string | null;
  loading: boolean;
  error: string | null;
  summaries: ProjectSummary[];
  summariesLoading: boolean;
}

export const projectAdapter: EntityAdapter<Project> =
  createEntityAdapter<Project>({
    selectId: (project: Project) => project.id,
    sortComparer: false,
  });

export const initialProjectState: ProjectState = projectAdapter.getInitialState(
  {
    selectedProjectId: null,
    loading: false,
    error: null,
    summaries: [],
    summariesLoading: false,
  }
);

export const projectReducer = createReducer(
  initialProjectState,
  // Load Projects
  on(ProjectActions.loadProjects, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ProjectActions.loadProjectsSuccess, (state, { projects }) =>
    projectAdapter.setAll(projects, {
      ...state,
      loading: false,
      error: null,
    })
  ),
  on(ProjectActions.loadProjectsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  // Load Project Summaries
  on(ProjectActions.loadProjectSummaries, (state) => ({
    ...state,
    summariesLoading: true,
    error: null,
  })),
  on(ProjectActions.loadProjectSummariesSuccess, (state, { summaries }) => ({
    ...state,
    summaries,
    summariesLoading: false,
    error: null,
  })),
  on(ProjectActions.loadProjectSummariesFailure, (state, { error }) => ({
    ...state,
    summariesLoading: false,
    error,
  })),
  // Load Project
  on(ProjectActions.loadProject, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ProjectActions.loadProjectSuccess, (state, { project }) =>
    projectAdapter.upsertOne(project, {
      ...state,
      loading: false,
      error: null,
    })
  ),
  on(ProjectActions.loadProjectFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  // Create Project
  on(ProjectActions.createProject, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ProjectActions.createProjectSuccess, (state, { project }) =>
    projectAdapter.addOne(project, {
      ...state,
      loading: false,
      error: null,
    })
  ),
  on(ProjectActions.createProjectFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  // Update Project
  on(ProjectActions.updateProject, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ProjectActions.updateProjectSuccess, (state, { project }) =>
    projectAdapter.updateOne(
      { id: project.id, changes: project },
      {
        ...state,
        loading: false,
        error: null,
      }
    )
  ),
  on(ProjectActions.updateProjectFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  // Delete Project
  on(ProjectActions.deleteProject, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ProjectActions.deleteProjectSuccess, (state, { id }) =>
    projectAdapter.removeOne(id, {
      ...state,
      loading: false,
      error: null,
      selectedProjectId:
        state.selectedProjectId === id ? null : state.selectedProjectId,
    })
  ),
  on(ProjectActions.deleteProjectFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  // Select Project
  on(ProjectActions.selectProject, (state, { id }) => ({
    ...state,
    selectedProjectId: id,
  }))
);
