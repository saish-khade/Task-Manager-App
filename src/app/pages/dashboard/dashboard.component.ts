import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../store/reducers';
import { ProjectSummary, Project } from '../../models/project.model';
import {
  selectProjectSummaries,
  selectProjectSummariesLoading,
} from '../../store/selectors/project.selectors';
import * as ProjectActions from '../../store/actions/project.actions';
import * as TaskActions from '../../store/actions/task.actions';
import { Router } from '@angular/router';
import { CreateProjectDto, UpdateProjectDto } from '../../models/project.model';
import { selectAllProjects } from '../../store/selectors/project.selectors';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  projectSummaries$: Observable<ProjectSummary[]>;
  loading$: Observable<boolean>;
  projects$: Observable<Project[]>;

  showProjectForm = false;
  editingProject: Project | null = null;

  constructor(private store: Store<AppState>, private router: Router) {
    this.projectSummaries$ = this.store.select(selectProjectSummaries);
    this.loading$ = this.store.select(selectProjectSummariesLoading);
    this.projects$ = this.store.select(selectAllProjects);
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.store.dispatch(ProjectActions.loadProjects());
    this.store.dispatch(TaskActions.loadTasks());
    this.store.dispatch(ProjectActions.loadProjectSummaries());
  }

  onSelectProject(projectId: string): void {
    this.router.navigate(['/tasks'], { queryParams: { projectId } });
  }

  onCreateProject(): void {
    this.editingProject = null;
    this.showProjectForm = true;
  }

  onEditProject(projectId: string): void {
    this.projects$
      .subscribe((projects) => {
        this.editingProject = projects.find((p) => p.id === projectId) || null;
        this.showProjectForm = true;
      })
      .unsubscribe();
  }

  onDeleteProject(projectId: string): void {
    if (
      confirm(
        'Are you sure you want to delete this project? All associated tasks will remain but will need to be reassigned.'
      )
    ) {
      this.store.dispatch(ProjectActions.deleteProject({ id: projectId }));

      // Reload summaries after a delay
      setTimeout(() => {
        this.store.dispatch(ProjectActions.loadProjectSummaries());
      }, 200);
    }
  }

  onSaveProject(project: CreateProjectDto | UpdateProjectDto): void {
    if ('id' in project) {
      this.store.dispatch(ProjectActions.updateProject({ project }));
    } else {
      this.store.dispatch(ProjectActions.createProject({ project }));
    }
    this.showProjectForm = false;
    this.editingProject = null;

    // Reload summaries after a delay
    setTimeout(() => {
      this.store.dispatch(ProjectActions.loadProjectSummaries());
    }, 200);
  }

  onCancelProjectForm(): void {
    this.showProjectForm = false;
    this.editingProject = null;
  }
}
