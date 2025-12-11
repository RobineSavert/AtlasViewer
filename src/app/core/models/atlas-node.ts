export interface AtlasNode {
  id: string;
  label: string;
  items?: any[];
  children?: AtlasNode[];
  coords?: [number, number]; // optional map coords
}
