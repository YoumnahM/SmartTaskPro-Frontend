import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './project-list.html',
  styleUrl: './project-list.css'
})
export class ProjectListComponent implements OnInit {
  private projectService = inject(ProjectService);
  private toastr = inject(ToastrService);
  private router = inject(Router);

  projects: Project[] = [];
  loading = false;

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.loading = true;

    this.projectService.getAll().subscribe({
      next: (response) => {
        this.projects = response;
      },
      error: () => {
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  editProject(id: number): void {
    this.router.navigate(['/projects/edit', id]);
  }

  openTasks(projectId: number): void {
    this.router.navigate(['/projects', projectId, 'tasks']);
  }

  deleteProject(id: number): void {
    const confirmed = confirm('Are you sure you want to delete this project?');

    if (!confirmed) return;

    this.projectService.delete(id).subscribe({
      next: (response) => {
        this.toastr.success(response.message || 'Project deleted successfully.', 'Success');
        this.loadProjects();
      }
    });
  }
}