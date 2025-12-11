import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Crumb {
  label: string;
  id: string;
}

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss'],
})
export class BreadcrumbComponent {
  @Input() items: Crumb[] = [];

  @Output() navigate = new EventEmitter<string>();

  go(id: string) {
    this.navigate.emit(id);
  }
}
