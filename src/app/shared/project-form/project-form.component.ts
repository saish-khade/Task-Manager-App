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
  Project,
  CreateProjectDto,
  UpdateProjectDto,
} from '../../models/project.model';

@Component({
  selector: 'app-project-form',
  templateUrl: './project-form.component.html',
  styleUrls: ['./project-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectFormComponent implements OnInit {
  @Input() project: Project | null = null;
  @Output() save = new EventEmitter<CreateProjectDto | UpdateProjectDto>();
  @Output() cancel = new EventEmitter<void>();

  projectForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.projectForm = this.fb.group({
      name: [
        this.project?.name || '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(50),
        ],
      ],
      description: [
        this.project?.description || '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(200),
        ],
      ],
    });
  }

  onSubmit(): void {
    if (this.projectForm.valid) {
      const formValue = this.projectForm.value;

      if (this.project) {
        // Update existing project
        const updateDto: UpdateProjectDto = {
          id: this.project.id,
          name: formValue.name,
          description: formValue.description,
        };
        this.save.emit(updateDto);
      } else {
        // Create new project
        const createDto: CreateProjectDto = {
          name: formValue.name,
          description: formValue.description,
        };
        this.save.emit(createDto);
      }
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  get isEditMode(): boolean {
    return this.project !== null;
  }
}
