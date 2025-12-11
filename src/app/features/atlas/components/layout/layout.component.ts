import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { DataService } from '../../../../core/services/data.service';
import { CommonModule } from '@angular/common';
import { AppTopBar } from '../appbar/appbar.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, AppTopBar, SidebarComponent],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
})
export class LayoutComponent {
  private data = inject(DataService);
  private router = inject(Router);

  items = this.data.getRoot().children ?? [];

  active = signal('');

  constructor() {
    this.router.events.subscribe(() => {
      const id = this.router.url.replace('/', '');
      this.active.set(id);
    });
  }

  go(id: string) {
    this.router.navigate([id]);
  }
}
