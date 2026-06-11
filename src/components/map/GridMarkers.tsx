import React, { memo } from 'react';
import { CircleMarker, Tooltip } from 'react-leaflet';
import type { GridPoint } from '../../types';
import { DISTRICTS } from '../../constants/districts';

interface GridMarkersProps {
  points: GridPoint[];
  selected: Set<string>;
  onToggle: (id: string) => void;
}

const GridMarkers: React.FC<GridMarkersProps> = memo(({ points, selected, onToggle }) => (
  <>
    {points.map((point) => {
      const district = DISTRICTS[point.district];
      const isSelected = selected.has(point.id);

      return (
        <CircleMarker
          key={point.id}
          center={[point.lat, point.lng]}
          radius={isSelected ? 9 : 7}
          pathOptions={{
            color: district.color,
            weight: isSelected ? 2.5 : 1.5,
            fillColor: district.color,
            fillOpacity: isSelected ? 0.88 : 0.18,
          }}
          eventHandlers={{
            click: () => onToggle(point.id),
          }}
        >
          <Tooltip sticky className="district-tooltip">
            <strong>{district.name}</strong>
            <br />
            <span style={{ fontSize: 10, opacity: 0.7 }}>
              {point.lat.toFixed(5)}, {point.lng.toFixed(5)}
            </span>
            <br />
            <span style={{ fontSize: 10, opacity: 0.6 }}>ID: {point.id}</span>
          </Tooltip>
        </CircleMarker>
      );
    })}
  </>
));

GridMarkers.displayName = 'GridMarkers';

export default GridMarkers;
