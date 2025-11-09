import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { AppState } from '../../store/reducers';
import {
  Task,
  CreateTaskDto,
  UpdateTaskDto,
  TaskStatus,
} from '../../models/task.model';
import { Project } from '../../models/project.model';
import { TaskFilter, SortConfig } from '../../models/filter.model';
import {
  selectFilteredAndSortedTasks,
  selectTaskLoading,
} from '../../store/selectors/task.selectors';
import { selectAllProjects } from '../../store/selectors/project.selectors';
import {
  selectTaskFilter,
  selectSortConfig,
} from '../../store/selectors/filter.selectors';
import * as TaskActions from '../../store/actions/task.actions';
import * as ProjectActions from '../../store/actions/project.actions';
import * as FilterActions from '../../store/actions/filter.actions';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TasksComponent implements OnInit {
  tasks$: Observable<Task[]>;
  projects$: Observable<Project[]>;
  loading$: Observable<boolean>;
  filter$: Observable<TaskFilter>;
  sortConfig$: Observable<SortConfig>;

  showTaskForm = false;
  editingTask: Task | null = null;
  selectedProjectId: string | null = null;
  showFilter = false;

  constructor(private store: Store<AppState>, private route: ActivatedRoute) {
    this.tasks$ = this.store.select(selectFilteredAndSortedTasks);
    this.projects$ = this.store.select(selectAllProjects);
    this.loading$ = this.store.select(selectTaskLoading);
    this.filter$ = this.store.select(selectTaskFilter);
    this.sortConfig$ = this.store.select(selectSortConfig);
  }

  ngOnInit(): void {
    this.loadData();

    // Check for project filter from query params
    this.route.queryParams.subscribe((params) => {
      console.log('=== ROUTE PARAMS ===');
      console.log('Query params:', params);

      if (params['projectId']) {
        this.selectedProjectId = params['projectId'];
        console.log('Setting filter with projectId:', params['projectId']);

        this.store.dispatch(
          FilterActions.setTaskFilter({
            filter: { projectId: params['projectId'] },
          })
        );
        this.showFilter = true;

        console.log('Filter dispatched, showFilter set to true');
      }
      console.log('===================');
    });

    // Subscribe to filter changes to debug
    this.filter$.subscribe((filter) => {
      console.log('Filter from store:', filter);
    });
  }

  loadData(): void {
    this.store.dispatch(ProjectActions.loadProjects());
    this.store.dispatch(TaskActions.loadTasks());
  }

  onCreateTask(): void {
    this.editingTask = null;
    this.showTaskForm = true;
  }

  onEditTask(task: Task): void {
    this.editingTask = task;
    this.showTaskForm = true;
  }

  onDeleteTask(taskId: string): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.store.dispatch(TaskActions.deleteTask({ id: taskId }));
    }
  }

  onStatusChange(event: { id: string; status: TaskStatus }): void {
    this.store.dispatch(
      TaskActions.updateTask({
        task: {
          id: event.id,
          status: event.status,
        },
      })
    );
  }

  onSaveTask(task: CreateTaskDto | UpdateTaskDto): void {
    if ('id' in task) {
      this.store.dispatch(TaskActions.updateTask({ task }));
    } else {
      this.store.dispatch(TaskActions.createTask({ task }));
    }
    this.showTaskForm = false;
    this.editingTask = null;
  }

  onCancelTaskForm(): void {
    this.showTaskForm = false;
    this.editingTask = null;
  }

  onFilterChange(filter: TaskFilter): void {
    this.store.dispatch(FilterActions.setTaskFilter({ filter }));
  }

  onSortChange(sortConfig: SortConfig): void {
    this.store.dispatch(FilterActions.setSortConfig({ sortConfig }));
  }

  onClearFilter(): void {
    this.store.dispatch(FilterActions.clearTaskFilter());
    this.selectedProjectId = null;
  }

  toggleFilter(): void {
    this.showFilter = !this.showFilter;
  }
}
