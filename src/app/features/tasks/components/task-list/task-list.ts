import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TaskItem } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskListComponent implements OnInit {
  private taskService = inject(TaskService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  tasks: TaskItem[] = [];
  loading = false;
  projectId = 0;

  ngOnInit(): void {
    const projectIdParam = this.route.snapshot.paramMap.get('projectId');
    this.projectId = Number(projectIdParam);

    if (!this.projectId) {
      this.toastr.error('Invalid project id.', 'Error');
      this.router.navigate(['/projects']);
      return;
    }

    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;

    this.taskService.getByProjectId(this.projectId).subscribe({
      next: (response) => {
        this.tasks = response;
      },
      error: () => {
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  editTask(id: number): void {
    this.router.navigate(['/tasks/edit', id], {
      queryParams: { projectId: this.projectId }
    });
  }

  deleteTask(id: number): void {
    const confirmed = confirm('Are you sure you want to delete this task?');

    if (!confirmed) return;

    this.taskService.delete(id).subscribe({
      next: (response) => {
        this.toastr.success(response.message || 'Task deleted successfully.', 'Success');
        this.loadTasks();
      }
    });
  }

  updateStatus(id: number, status: string): void {
    this.taskService.updateStatus(id, { status }).subscribe({
      next: (response) => {
        this.toastr.success(response.message || 'Task status updated.', 'Success');
        this.loadTasks();
      }
    });
  }

  getNextStatus(currentStatus: string): string {
    switch (currentStatus) {
      case 'ToDo':
        return 'InProgress';
      case 'InProgress':
        return 'Done';
      case 'Done':
        return 'ToDo';
      default:
        return 'ToDo';
    }
  }
}