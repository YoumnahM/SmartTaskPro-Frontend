export interface Project {
  id: number;
  name: string;
  description?: string | null;
  createdByUserId: number;
  createdAt: string;
  updatedAt?: string | null;
}

export interface CreateProjectRequest {
  name: string;
  description?: string | null;
}

export interface UpdateProjectRequest {
  name: string;
  description?: string | null;
}