import { useState, useCallback, useMemo } from 'react';
import type { GridPoint, DistrictKey } from '../types';
import { buildGrid, toCsvRows, serializeCsv } from '../utils/grid';
import { DEFAULT_RADIUS_M, DISTRICT_KEYS } from '../constants/districts';

export interface GridState {
  gridPoints: GridPoint[];
  selected: Set<string>;
  selectedDistricts: Set<DistrictKey>;
  radiusM: number;
  csv: string;
  selectedPoints: GridPoint[];
}

export interface GridActions {
  toggleDistrict: (key: DistrictKey) => void;
  setRadius: (m: number) => void;
  togglePoint: (id: string) => void;
  selectAll: () => void;
  clearAll: () => void;
}

export function useGrid(): GridState & GridActions {
  const [selectedDistricts, setSelectedDistricts] = useState<Set<DistrictKey>>(
    new Set(Array.from(DISTRICT_KEYS)),
  );
  const [radiusM, setRadiusM] = useState(DEFAULT_RADIUS_M);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const gridPoints = useMemo(
    () => buildGrid(selectedDistricts, radiusM),
    [selectedDistricts, radiusM],
  );

  const selectedPoints = useMemo(
    () => gridPoints.filter((p) => selected.has(p.id)),
    [gridPoints, selected],
  );

  const csv = useMemo(
    () => serializeCsv(toCsvRows(selectedPoints, radiusM)),
    [selectedPoints, radiusM],
  );

  const toggleDistrict = useCallback((key: DistrictKey) => {
    setSelectedDistricts((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
    setSelected(new Set());
  }, []);

  const setRadius = useCallback((m: number) => {
    setRadiusM(m);
    setSelected(new Set());
  }, []);

  const togglePoint = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    setSelected(new Set(Array.from(gridPoints).map((p) => p.id)));
  }, [gridPoints]);

  const clearAll = useCallback(() => {
    setSelected(new Set());
  }, []);

  return {
    gridPoints,
    selected,
    selectedDistricts,
    radiusM,
    csv,
    selectedPoints,
    toggleDistrict,
    setRadius,
    togglePoint,
    selectAll,
    clearAll,
  };
}
