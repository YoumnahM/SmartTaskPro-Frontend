import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthenticationService } from '../../core/services/authentication.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class SidebarComponent {
  private authService = inject(AuthenticationService);
  private router = inject(Router);

  @Input() isOpen = false;
  @Output() closeSidebar = new EventEmitter<void>();

  logout(): void {
    this.authService.logout();
    this.closeSidebar.emit();
    this.router.navigate(['/login']);
  }

  onNavigate(): void {
    this.closeSidebar.emit();
  }
}