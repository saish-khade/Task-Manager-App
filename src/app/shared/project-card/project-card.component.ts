import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';
import { ProjectSummary } from '../../models/project.model';

@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.component.html',
  styleUrls: ['./project-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCardComponent {
  @Input() summary!: ProjectSummary;
  @Output() select = new EventEmitter<string>();
  @Output() edit = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();

  onSelect(): void {
    this.select.emit(this.summary.project.id);
  }

  onEdit(event: Event): void {
    event.stopPropagation();
    this.edit.emit(this.summary.project.id);
  }

  onDelete(event: Event): void {
    event.stopPropagation();
    this.delete.emit(this.summary.project.id);
  }

  getCompletionPercentage(): number {
    if (this.summary.taskCounts.total === 0) return 0;
    return Math.round(
      (this.summary.taskCounts.completed / this.summary.taskCounts.total) * 100
    );
  }
}
