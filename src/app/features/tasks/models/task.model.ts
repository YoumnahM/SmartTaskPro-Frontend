export interface TaskItem {
  id: number;
  title: string;
  description?: string | null;
  status: string;
  priority: string;
  dueDate?: string | null;
  projectId: number;
  assignedUserId?: number | null;
  createdAt: string;
  updatedAt?: string | null;
}

export interface CreateTaskRequest {
  title: string;
  description?: string | null;
  status: string;
  priority: string;
  dueDate?: string | null;
  projectId: number;
  assignedUserId?: number | null;
}

export interface UpdateTaskRequest {
  title: string;
  description?: string | null;
  status: string;
  priority: string;
  dueDate?: string | null;
  projectId: number;
  assignedUserId?: number | null;
}

export interface UpdateTaskStatusRequest {
  status: string;
}