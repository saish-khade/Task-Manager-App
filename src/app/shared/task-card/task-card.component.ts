import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';
import { Task, TaskStatus, TaskPriority } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();
  @Output() statusChange = new EventEmitter<{
    id: string;
    status: TaskStatus;
  }>();

  TaskStatus = TaskStatus;
  TaskPriority = TaskPriority;

  onEdit(): void {
    this.edit.emit(this.task);
  }

  onDelete(): void {
    this.delete.emit(this.task.id);
  }

  onStatusChange(status: TaskStatus): void {
    this.statusChange.emit({ id: this.task.id, status });
  }

  getPriorityClass(): string {
    switch (this.task.priority) {
      case TaskPriority.CRITICAL:
        return 'priority-critical';
      case TaskPriority.HIGH:
        return 'priority-high';
      case TaskPriority.MEDIUM:
        return 'priority-medium';
      case TaskPriority.LOW:
        return 'priority-low';
      default:
        return '';
    }
  }

  getStatusClass(): string {
    switch (this.task.status) {
      case TaskStatus.NOT_STARTED:
        return 'status-not-started';
      case TaskStatus.IN_PROGRESS:
        return 'status-in-progress';
      case TaskStatus.COMPLETED:
        return 'status-completed';
      default:
        return '';
    }
  }

  isOverdue(): boolean {
    return (
      new Date(this.task.dueDate) < new Date() &&
      this.task.status !== TaskStatus.COMPLETED
    );
  }
}
