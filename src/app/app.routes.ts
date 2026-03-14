import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { LoginComponent } from './features/auth/login/login';
import { RegisterComponent } from './features/auth/register/register';
import { DashboardComponent } from './features/dashboard/dashboard';
import { ProjectListComponent } from './features/projects/components/project-list/project-list';
import { ProjectFormComponent } from './features/projects/components/project-form/project-form';
import { TaskListComponent } from './features/tasks/components/task-list/task-list';
import { TaskFormComponent } from './features/tasks/components/task-form/task-form';
import { MainLayoutComponent } from './layout/main-layout/main-layout';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent, data: { title: 'Dashboard' } },
      { path: 'projects', component: ProjectListComponent, data: { title: 'Projects' } },
      { path: 'projects/new', component: ProjectFormComponent, data: { title: 'Create Project' } },
      { path: 'projects/edit/:id', component: ProjectFormComponent, data: { title: 'Edit Project' } },
      { path: 'projects/:projectId/tasks', component: TaskListComponent, data: { title: 'Tasks' } },
      { path: 'projects/:projectId/tasks/new', component: TaskFormComponent, data: { title: 'Create Task' } },
      { path: 'tasks/edit/:id', component: TaskFormComponent, data: { title: 'Edit Task' } }
    ]
  },

  { path: '**', redirectTo: 'login' }
];