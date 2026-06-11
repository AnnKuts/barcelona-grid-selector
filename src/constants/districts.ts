import type { District, DistrictKey, LatLngTuple } from '../types';

export const DISTRICTS: Record<DistrictKey, District> = {
  eixample: {
    key: 'eixample',
    name: 'Eixample',
    color: '#f78166',
    fillColor: '#f78166',
    fillOpacity: 0.07,
    pillClass: 'pill-eixample',
    polygon: [
      [41.3936, 2.1526],
      [41.3936, 2.1800],
      [41.4040, 2.1800],
      [41.4040, 2.1726],
      [41.4080, 2.1600],
      [41.4070, 2.1526],
      [41.3936, 2.1526],
    ],
  },
  gracia: {
    key: 'gracia',
    name: 'Gràcia',
    color: '#7ee787',
    fillColor: '#7ee787',
    fillOpacity: 0.08,
    pillClass: 'pill-gracia',
    polygon: [
      [41.4040, 2.1520],
      [41.4040, 2.1726],
      [41.4080, 2.1726],
      [41.4175, 2.1600],
      [41.4175, 2.1520],
      [41.4040, 2.1520],
    ],
  },
  ciutat: {
    key: 'ciutat',
    name: 'Ciutat Vella',
    color: '#79c0ff',
    fillColor: '#79c0ff',
    fillOpacity: 0.08,
    pillClass: 'pill-ciutat',
    polygon: [
      [41.3750, 2.1620],
      [41.3750, 2.1850],
      [41.3840, 2.1850],
      [41.3870, 2.1780],
      [41.3870, 2.1620],
      [41.3750, 2.1620],
    ],
  },
};

export const DISTRICT_KEYS = Object.keys(DISTRICTS) as DistrictKey[];

export const MAP_CENTER: LatLngTuple = [41.3951, 2.168];
export const MAP_ZOOM = 14;

export const DEFAULT_SPACING_M = 700;
export const DEFAULT_RADIUS_M = 1000;

export const SPACING_MIN = 300;
export const SPACING_MAX = 1500;
export const SPACING_STEP = 50;
