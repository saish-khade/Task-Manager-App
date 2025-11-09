import { createAction, props } from '@ngrx/store';
import {
  Project,
  CreateProjectDto,
  UpdateProjectDto,
  ProjectSummary,
} from '../../models/project.model';

// Load Projects
export const loadProjects = createAction('[Project] Load Projects');
export const loadProjectsSuccess = createAction(
  '[Project] Load Projects Success',
  props<{ projects: Project[] }>()
);
export const loadProjectsFailure = createAction(
  '[Project] Load Projects Failure',
  props<{ error: string }>()
);

// Load Project Summaries
export const loadProjectSummaries = createAction(
  '[Project] Load Project Summaries'
);
export const loadProjectSummariesSuccess = createAction(
  '[Project] Load Project Summaries Success',
  props<{ summaries: ProjectSummary[] }>()
);
export const loadProjectSummariesFailure = createAction(
  '[Project] Load Project Summaries Failure',
  props<{ error: string }>()
);

// Load Project by ID
export const loadProject = createAction(
  '[Project] Load Project',
  props<{ id: string }>()
);
export const loadProjectSuccess = createAction(
  '[Project] Load Project Success',
  props<{ project: Project }>()
);
export const loadProjectFailure = createAction(
  '[Project] Load Project Failure',
  props<{ error: string }>()
);

// Create Project
export const createProject = createAction(
  '[Project] Create Project',
  props<{ project: CreateProjectDto }>()
);
export const createProjectSuccess = createAction(
  '[Project] Create Project Success',
  props<{ project: Project }>()
);
export const createProjectFailure = createAction(
  '[Project] Create Project Failure',
  props<{ error: string }>()
);

// Update Project
export const updateProject = createAction(
  '[Project] Update Project',
  props<{ project: UpdateProjectDto }>()
);
export const updateProjectSuccess = createAction(
  '[Project] Update Project Success',
  props<{ project: Project }>()
);
export const updateProjectFailure = createAction(
  '[Project] Update Project Failure',
  props<{ error: string }>()
);

// Delete Project
export const deleteProject = createAction(
  '[Project] Delete Project',
  props<{ id: string }>()
);
export const deleteProjectSuccess = createAction(
  '[Project] Delete Project Success',
  props<{ id: string }>()
);
export const deleteProjectFailure = createAction(
  '[Project] Delete Project Failure',
  props<{ error: string }>()
);

// Select Project
export const selectProject = createAction(
  '[Project] Select Project',
  props<{ id: string | null }>()
);
