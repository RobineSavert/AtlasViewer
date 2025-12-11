import { Component, Input, computed } from '@angular/core';
import { ChartModule } from '@progress/kendo-angular-charts';
import { AtlasNode } from '../../../../core/models/atlas-node';

@Component({
  selector: 'app-dimension-chart',
  standalone: true,
  imports: [ChartModule],
  templateUrl: './dimension-chart.component.html',
  styleUrls: ['./dimension-chart.component.scss'],
})
export class DimensionChartComponent {
  @Input({ required: true }) node!: AtlasNode;

  private directItems = computed(() => this.node.items ?? []);
  private aggregatedItems = computed(() => {
    if (!this.node.children?.length) return [];

    return this.node.children.map((child) => {
      const sum = (child.items ?? []).reduce((acc, cur) => acc + (cur.population ?? 0), 0);

      return {
        label: child.label,
        value: sum,
      };
    });
  });

  chartData = computed(() => {
    if (this.directItems().length) {
      return this.directItems().map((d) => ({
        label: d.city,
        value: d.population,
      }));
    }
    return this.aggregatedItems();
  });

  categories = computed(() => this.chartData().map((d) => d.label));
}
