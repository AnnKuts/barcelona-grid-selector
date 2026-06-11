export type LatLngTuple = [number, number];

export interface District {
  key: string;
  name: string;
  color: string;
  fillColor: string;
  fillOpacity: number;
  pillClass: string;
  polygon: LatLngTuple[];
}

export type DistrictKey = 'eixample' | 'gracia' | 'ciutat';

export interface GridPoint {
  id: string;
  lat: number;
  lng: number;
  district: DistrictKey;
}

export interface CsvRow {
  district: string;
  point_id: string;
  latitude: number;
  longitude: number;
  radius_m: number;
  notes: string;
}
