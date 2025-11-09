import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, mergeMap } from 'rxjs/operators';
import { ProjectService } from '../../services/project.service';
import * as ProjectActions from '../actions/project.actions';

@Injectable()
export class ProjectEffects {
  loadProjects$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.loadProjects),
      switchMap(() =>
        this.projectService.getProjects().pipe(
          map((projects) => ProjectActions.loadProjectsSuccess({ projects })),
          catchError((error) =>
            of(ProjectActions.loadProjectsFailure({ error: error.message }))
          )
        )
      )
    )
  );

  loadProjectSummaries$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.loadProjectSummaries),
      switchMap(() =>
        this.projectService.getProjectSummaries().pipe(
          map((summaries) =>
            ProjectActions.loadProjectSummariesSuccess({ summaries })
          ),
          catchError((error) =>
            of(
              ProjectActions.loadProjectSummariesFailure({
                error: error.message,
              })
            )
          )
        )
      )
    )
  );

  loadProject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.loadProject),
      switchMap(({ id }) =>
        this.projectService.getProjectById(id).pipe(
          map((project) => {
            if (project) {
              return ProjectActions.loadProjectSuccess({ project });
            } else {
              return ProjectActions.loadProjectFailure({
                error: 'Project not found',
              });
            }
          }),
          catchError((error) =>
            of(ProjectActions.loadProjectFailure({ error: error.message }))
          )
        )
      )
    )
  );

  createProject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.createProject),
      mergeMap(({ project }) =>
        this.projectService.createProject(project).pipe(
          map((createdProject) =>
            ProjectActions.createProjectSuccess({ project: createdProject })
          ),
          catchError((error) =>
            of(ProjectActions.createProjectFailure({ error: error.message }))
          )
        )
      )
    )
  );

  updateProject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.updateProject),
      mergeMap(({ project }) =>
        this.projectService.updateProject(project).pipe(
          map((updatedProject) =>
            ProjectActions.updateProjectSuccess({ project: updatedProject })
          ),
          catchError((error) =>
            of(ProjectActions.updateProjectFailure({ error: error.message }))
          )
        )
      )
    )
  );

  deleteProject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.deleteProject),
      mergeMap(({ id }) =>
        this.projectService.deleteProject(id).pipe(
          map(() => ProjectActions.deleteProjectSuccess({ id })),
          catchError((error) =>
            of(ProjectActions.deleteProjectFailure({ error: error.message }))
          )
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private projectService: ProjectService
  ) {}
}
