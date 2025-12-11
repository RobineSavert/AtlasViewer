import { Injectable } from '@angular/core';

export interface AtlasNode {
  id: string;
  label: string;
  items?: any[];
  children?: AtlasNode[];
}

@Injectable({ providedIn: 'root' })
export class DataService {
  private atlas: AtlasNode = {
    id: 'world',
    label: 'World',
    children: [
      {
        id: 'europe',
        label: 'Europe',
        children: [
          {
            id: 'netherlands',
            label: 'Netherlands',
            items: [
              { city: 'Amsterdam', population: 921000 },
              { city: 'Rotterdam', population: 586000 },
              { city: 'Utrecht', population: 357000 },
            ],
          },
          {
            id: 'germany',
            label: 'Germany',
            items: [
              { city: 'Berlin', population: 3660000 },
              { city: 'Hamburg', population: 1840000 },
            ],
          },
        ],
      },
      {
        id: 'asia',
        label: 'Asia',
        children: [
          {
            id: 'japan',
            label: 'Japan',
            items: [
              { city: 'Tokyo', population: 13960000 },
              { city: 'Osaka', population: 2690000 },
            ],
          },
          {
            id: 'china',
            label: 'China',
            items: [
              { city: 'Shanghai', population: 26300000 },
              { city: 'Beijing', population: 21800000 },
            ],
          },
        ],
      },
    ],
  };

  findPathTo(id: string): AtlasNode[] {
    const path: AtlasNode[] = [];

    const walk = (node: AtlasNode): boolean => {
      path.push(node);

      if (node.id === id) {
        return true;
      }

      if (node.children) {
        for (const child of node.children) {
          if (walk(child)) return true;
        }
      }

      path.pop();
      return false;
    };

    walk(this.atlas);
    return path;
  }

  getRoot(): AtlasNode {
    return this.atlas;
  }

  findById(id: string): AtlasNode | null {
    const walk = (node: AtlasNode): AtlasNode | null => {
      if (node.id === id) return node;
      if (!node.children) return null;
      for (const child of node.children) {
        const found = walk(child);
        if (found) return found;
      }
      return null;
    };

    return walk(this.atlas);
  }
}
