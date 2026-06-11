import type { GridPoint, CsvRow, DistrictKey } from '../types';
import { DISTRICTS } from '../constants/districts';

export function metresToDeg(metres: number, lat: number) {
  const latDeg = metres / 111_320;
  const lngDeg = metres / (111_320 * Math.cos((lat * Math.PI) / 180));
  return { latDeg, lngDeg };
}

export function pointInPolygon(
  lat: number,
  lng: number,
  polygon: [number, number][],
): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const intersect =
      yi > lng !== yj > lng &&
      lat < ((xj - xi) * (lng - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function buildGrid(spacingMetres: number): GridPoint[] {
  const allPolygons = Object.values(DISTRICTS).flatMap((d) => d.polygon);
  const allLats = allPolygons.map(([lat]) => lat);
  const allLngs = allPolygons.map(([, lng]) => lng);

  const minLat = Math.min(...allLats);
  const maxLat = Math.max(...allLats);
  const minLng = Math.min(...allLngs);
  const maxLng = Math.max(...allLngs);

  const midLat = (minLat + maxLat) / 2;
  const { latDeg, lngDeg } = metresToDeg(spacingMetres, midLat);

  const points: GridPoint[] = [];
  let idx = 0;

  for (let lat = minLat; lat <= maxLat + latDeg; lat += latDeg) {
    for (let lng = minLng; lng <= maxLng + lngDeg; lng += lngDeg) {
      let districtKey: DistrictKey | null = null;

      for (const [key, district] of Object.entries(DISTRICTS) as [DistrictKey, typeof DISTRICTS[DistrictKey]][]) {
        if (pointInPolygon(lat, lng, district.polygon)) {
          districtKey = key;
          break;
        }
      }

      if (!districtKey) continue;

      points.push({
        id: `${districtKey}_${String(idx).padStart(3, '0')}`,
        lat: parseFloat(lat.toFixed(6)),
        lng: parseFloat(lng.toFixed(6)),
        district: districtKey,
      });
      idx++;
    }
  }

  return points;
}

export function toCsvRows(points: GridPoint[], radiusM: number): CsvRow[] {
  return points.map((p) => ({
    district: DISTRICTS[p.district].name,
    point_id: p.id,
    latitude: p.lat,
    longitude: p.lng,
    radius_m: radiusM,
    notes: '',
  }));
}

export function serializeCsv(rows: CsvRow[]): string {
  if (rows.length === 0) return '';
  const header = 'district,point_id,latitude,longitude,radius_m,notes';
  const body = rows.map(
    (r) =>
      `${r.district},${r.point_id},${r.latitude},${r.longitude},${r.radius_m},${r.notes}`,
  );
  return [header, ...body].join('\n');
}

export function downloadCsvFile(csv: string, filename = 'barcelona_search_points.csv'): void {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
