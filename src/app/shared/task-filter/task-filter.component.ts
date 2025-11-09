import {
  Component,
  EventEmitter,
  Input,
  Output,
  ChangeDetectionStrategy,
  OnChanges,
  SimpleChanges,
  OnInit,
  ChangeDetectorRef,
} from '@angular/core';
import {
  TaskFilter,
  SortConfig,
  SortBy,
  SortOrder,
} from '../../models/filter.model';
import { TaskPriority, TaskStatus } from '../../models/task.model';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-task-filter',
  templateUrl: './task-filter.component.html',
  styleUrls: ['./task-filter.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskFilterComponent implements OnInit, OnChanges {
  @Input() filter: TaskFilter = {};
  @Input() sortConfig!: SortConfig;
  @Input() projects: Project[] = [];
  @Output() filterChange = new EventEmitter<TaskFilter>();
  @Output() sortChange = new EventEmitter<SortConfig>();
  @Output() clearFilter = new EventEmitter<void>();

  priorities = Object.values(TaskPriority);
  statuses = Object.values(TaskStatus);
  sortByOptions = Object.values(SortBy);
  sortOrders = Object.values(SortOrder);

  // Local state for form controls
  selectedStatus = '';
  selectedPriority = '';
  selectedProjectId = '';
  searchQuery = '';

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    // Initialize local state from filter input
    this.updateLocalState();
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('=== NG ON CHANGES ===');
    console.log('Changes:', changes);

    if (changes['filter']) {
      console.log('Filter changed');
      this.updateLocalState();
    }

    if (changes['projects']) {
      console.log('Projects changed:', changes['projects'].currentValue);
    }

    console.log('====================');
  }

  private updateLocalState(): void {
    console.log('=== UPDATE LOCAL STATE ===');
    console.log('Current filter input:', this.filter);
    console.log('Current projects:', this.projects);

    this.selectedStatus = this.filter?.status || '';
    this.selectedPriority = this.filter?.priority || '';
    this.selectedProjectId = this.filter?.projectId || '';
    this.searchQuery = this.filter?.searchQuery || '';

    console.log('Updated selectedProjectId:', this.selectedProjectId);
    console.log(
      'Projects available:',
      this.projects.map((p) => ({ id: p.id, name: p.name }))
    );

    // Manually trigger change detection
    this.cdr.markForCheck();
    console.log('Change detection marked');
    console.log('========================');
  }

  onStatusChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedStatus = value;
    this.filterChange.emit({
      ...this.filter,
      status: value ? (value as TaskStatus) : undefined,
    });
  }

  onPriorityChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedPriority = value;
    this.filterChange.emit({
      ...this.filter,
      priority: value ? (value as TaskPriority) : undefined,
    });
  }

  onProjectChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedProjectId = value;
    this.filterChange.emit({
      ...this.filter,
      projectId: value || undefined,
    });
  }

  onProjectChangeModel(value: string): void {
    console.log('Project changed via ngModel:', value);
    this.filterChange.emit({
      ...this.filter,
      projectId: value || undefined,
    });
  }

  onSearchChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery = value;
    this.filterChange.emit({
      ...this.filter,
      searchQuery: value || undefined,
    });
  }

  onSortByChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as SortBy;
    this.sortChange.emit({
      ...this.sortConfig,
      sortBy: value,
    });
  }

  onSortOrderChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as SortOrder;
    this.sortChange.emit({
      ...this.sortConfig,
      sortOrder: value,
    });
  }

  onClearFilter(): void {
    this.selectedStatus = '';
    this.selectedPriority = '';
    this.selectedProjectId = '';
    this.searchQuery = '';
    this.clearFilter.emit();
  }

  hasActiveFilters(): boolean {
    return !!(
      this.filter.status ||
      this.filter.priority ||
      this.filter.projectId ||
      this.filter.searchQuery
    );
  }
}
