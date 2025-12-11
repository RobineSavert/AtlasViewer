import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GridModule } from '@progress/kendo-angular-grid';
import { DataService, AtlasNode } from '../../../../core/services/data.service';
import { BreadcrumbComponent } from '../../components/breadcrumb/breadcrumb.component';
import { DimensionChartComponent } from '../../components/dimension-chart/dimension-chart.component';

@Component({
  selector: 'app-dimension-view',
  standalone: true,
  imports: [BreadcrumbComponent, DimensionChartComponent, GridModule],
  templateUrl: './dimension-view.component.html',
  styleUrls: ['./dimension-view.component.scss'],
})
export class DimensionViewComponent {
  private route = inject(ActivatedRoute);
  private data = inject(DataService);
  private router = inject(Router);

  node: AtlasNode | null = null;
  breadcrumbs: AtlasNode[] = [];

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (!id) return;

      this.node = this.data.findById(id);

      this.breadcrumbs = this.data.findPathTo(id);
    });
  }

  goTo(id: string) {
    this.router.navigate([id]);
  }
}
