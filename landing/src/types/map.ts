export type EquipmentType =
  | 'Pickup Truck'
  | 'Gooseneck Trailer'
  | 'Flatbed Trailer'
  | 'Hotshot Trailer';

export interface RoutePoint {
  city: string;
  state: string;
  coords: [number, number]; // [longitude, latitude]
}

export interface RouteData {
  id: string;
  origin: RoutePoint;
  destination: RoutePoint;
  ratePerMile: number;
  equipment: EquipmentType;
  weight: string;
  miles: number;
  color: string;
}

export interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  route: RouteData | null;
}
