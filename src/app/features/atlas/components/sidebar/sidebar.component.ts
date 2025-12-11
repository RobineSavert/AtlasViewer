import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

export interface SidebarItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
  private router = inject(Router);

  @Input() items: SidebarItem[] = [];
  @Input() active = '';

  @Output() navigate = new EventEmitter<string>();

  onClick(id: string) {
    this.navigate.emit(id);
  }
}
