export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProjectDto {
  name: string;
  description: string;
}

export interface UpdateProjectDto {
  id: string;
  name?: string;
  description?: string;
}

export interface ProjectSummary {
  project: Project;
  taskCounts: {
    notStarted: number;
    inProgress: number;
    completed: number;
    total: number;
  };
}
