import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './project-form.html',
  styleUrl: './project-form.css'
})
export class ProjectFormComponent implements OnInit {
  private projectService = inject(ProjectService);
  private toastr = inject(ToastrService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  id: number | null = null;
  name = '';
  description = '';
  loading = false;
  isEditMode = false;

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.loadProject(this.id);
    }
  }

  loadProject(id: number): void {
    this.loading = true;

    this.projectService.getById(id).subscribe({
      next: (project) => {
        this.name = project.name;
        this.description = project.description ?? '';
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
    if (!this.name.trim()) {
      this.toastr.warning('Project name is required.', 'Validation');
      return;
    }

    const payload = {
      name: this.name.trim(),
      description: this.description?.trim() || null
    };

    this.loading = true;

    if (this.isEditMode && this.id) {
      this.projectService.update(this.id, payload).subscribe({
        next: (response) => {
          this.toastr.success(response.message || 'Project updated successfully.', 'Success');
          this.router.navigate(['/projects']);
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

    this.projectService.create(payload).subscribe({
      next: () => {
        this.toastr.success('Project created successfully.', 'Success');
        this.router.navigate(['/projects']);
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