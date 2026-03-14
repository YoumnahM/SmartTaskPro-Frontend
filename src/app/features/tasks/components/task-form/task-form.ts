import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskFormComponent implements OnInit {
  private taskService = inject(TaskService);
  private toastr = inject(ToastrService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  id: number | null = null;
  projectId = 0;
  title = '';
  description = '';
  status = 'ToDo';
  priority = 'Medium';
  dueDate = '';
  assignedUserId: number | null = null;

  loading = false;
  isEditMode = false;

  statuses = ['ToDo', 'InProgress', 'Done'];
  priorities = ['Low', 'Medium', 'High'];

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const projectIdFromParams = this.route.snapshot.paramMap.get('projectId');
    const projectIdFromQuery = this.route.snapshot.queryParamMap.get('projectId');

    if (projectIdFromParams) {
      this.projectId = Number(projectIdFromParams);
    }

    if (projectIdFromQuery) {
      this.projectId = Number(projectIdFromQuery);
    }

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.loadTask(this.id);
    }
  }

  loadTask(id: number): void {
    this.loading = true;

    this.taskService.getById(id).subscribe({
      next: (task) => {
        this.title = task.title;
        this.description = task.description ?? '';
        this.status = task.status;
        this.priority = task.priority;
        this.projectId = task.projectId;
        this.assignedUserId = task.assignedUserId ?? null;

        if (task.dueDate) {
          this.dueDate = task.dueDate.substring(0, 10);
        }
      },
      error: () => {
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  submit(): void {
    if (!this.title.trim()) {
      this.toastr.warning('Task title is required.', 'Validation');
      return;
    }

    if (!this.projectId) {
      this.toastr.warning('Project id is required.', 'Validation');
      return;
    }

    const payload = {
      title: this.title.trim(),
      description: this.description?.trim() || null,
      status: this.status,
      priority: this.priority,
      dueDate: this.dueDate || null,
      projectId: this.projectId,
      assignedUserId: this.assignedUserId || null
    };

    this.loading = true;

    if (this.isEditMode && this.id) {
      this.taskService.update(this.id, payload).subscribe({
        next: (response) => {
          this.toastr.success(response.message || 'Task updated successfully.', 'Success');
          this.router.navigate(['/projects', this.projectId, 'tasks']);
        },
        error: () => {
          this.loading = false;
        },
        complete: () => {
          this.loading = false;
        }
      });
      return;
    }

    this.taskService.create(payload).subscribe({
      next: () => {
        this.toastr.success('Task created successfully.', 'Success');
        this.router.navigate(['/projects', this.projectId, 'tasks']);
      },
      error: () => {
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}