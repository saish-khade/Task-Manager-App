import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ChangeDetectionStrategy,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  Task,
  TaskPriority,
  TaskStatus,
  CreateTaskDto,
  UpdateTaskDto,
} from '../../models/task.model';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskFormComponent implements OnInit {
  @Input() task: Task | null = null;
  @Input() projects: Project[] = [];
  @Input() selectedProjectId: string | null = null;
  @Output() save = new EventEmitter<CreateTaskDto | UpdateTaskDto>();
  @Output() cancel = new EventEmitter<void>();

  taskForm!: FormGroup;
  priorities = Object.values(TaskPriority);
  statuses = Object.values(TaskStatus);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    this.taskForm = this.fb.group({
      title: [
        this.task?.title || '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100),
        ],
      ],
      description: [
        this.task?.description || '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(500),
        ],
      ],
      dueDate: [
        this.task?.dueDate
          ? new Date(this.task.dueDate).toISOString().split('T')[0]
          : tomorrow.toISOString().split('T')[0],
        Validators.required,
      ],
      priority: [
        this.task?.priority || TaskPriority.MEDIUM,
        Validators.required,
      ],
      status: [
        this.task?.status || TaskStatus.NOT_STARTED,
        Validators.required,
      ],
      projectId: [
        this.task?.projectId ||
          this.selectedProjectId ||
          (this.projects.length > 0 ? this.projects[0].id : ''),
        Validators.required,
      ],
    });
  }

  onSubmit(): void {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;

      if (this.task) {
        // Update existing task
        const updateDto: UpdateTaskDto = {
          id: this.task.id,
          title: formValue.title,
          description: formValue.description,
          dueDate: new Date(formValue.dueDate),
          priority: formValue.priority,
          status: formValue.status,
          projectId: formValue.projectId,
        };
        this.save.emit(updateDto);
      } else {
        // Create new task
        const createDto: CreateTaskDto = {
          title: formValue.title,
          description: formValue.description,
          dueDate: new Date(formValue.dueDate),
          priority: formValue.priority,
          projectId: formValue.projectId,
        };
        this.save.emit(createDto);
      }
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  get isEditMode(): boolean {
    return this.task !== null;
  }
}
