import { useState, useCallback, useMemo } from 'react';
import type { GridPoint } from '../types';
import { buildGrid, toCsvRows, serializeCsv } from '../utils/grid';
import { DEFAULT_SPACING_M, DEFAULT_RADIUS_M } from '../constants/districts';

export interface GridState {
  gridPoints: GridPoint[];
  selected: Set<string>;
  spacingM: number;
  radiusM: number;
  csv: string;
  selectedPoints: GridPoint[];
}

export interface GridActions {
  setSpacing: (m: number) => void;
  setRadius: (m: number) => void;
  togglePoint: (id: string) => void;
  selectAll: () => void;
  clearAll: () => void;
}

export function useGrid(): GridState & GridActions {
  const [spacingM, setSpacingM] = useState(DEFAULT_SPACING_M);
  const [radiusM, setRadiusM] = useState(DEFAULT_RADIUS_M);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const gridPoints = useMemo(() => buildGrid(spacingM), [spacingM]);

  const selectedPoints = useMemo(
    () => gridPoints.filter((p) => selected.has(p.id)),
    [gridPoints, selected],
  );

  const csv = useMemo(
    () => serializeCsv(toCsvRows(selectedPoints, radiusM)),
    [selectedPoints, radiusM],
  );

  const setSpacing = useCallback((m: number) => {
    setSpacingM(m);
    setSelected(new Set());
  }, []);

  const setRadius = useCallback((m: number) => {
    setRadiusM(m);
  }, []);

  const togglePoint = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    setSelected(new Set(gridPoints.map((p) => p.id)));
  }, [gridPoints]);

  const clearAll = useCallback(() => {
    setSelected(new Set());
  }, []);

  return {
    gridPoints,
    selected,
    spacingM,
    radiusM,
    csv,
    selectedPoints,
    setSpacing,
    setRadius,
    togglePoint,
    selectAll,
    clearAll,
  };
}
