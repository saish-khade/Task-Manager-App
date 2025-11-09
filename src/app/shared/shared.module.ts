import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TaskCardComponent } from './task-card/task-card.component';
import { ProjectCardComponent } from './project-card/project-card.component';
import { TaskFormComponent } from './task-form/task-form.component';
import { ProjectFormComponent } from './project-form/project-form.component';
import { TaskFilterComponent } from './task-filter/task-filter.component';

@NgModule({
  declarations: [
    TaskCardComponent,
    ProjectCardComponent,
    TaskFormComponent,
    ProjectFormComponent,
    TaskFilterComponent,
  ],
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterModule],
  exports: [
    TaskCardComponent,
    ProjectCardComponent,
    TaskFormComponent,
    ProjectFormComponent,
    TaskFilterComponent,
  ],
})
export class SharedModule {}
