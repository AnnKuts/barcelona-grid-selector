import React from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import type { GridPoint } from '../../types';
import { MAP_CENTER, MAP_ZOOM } from '../../constants/districts';
import DistrictPolygons from './DistrictPolygons';
import GridMarkers from './GridMarkers';

interface BarcelonaMapProps {
  gridPoints: GridPoint[];
  selected: Set<string>;
  onToggle: (id: string) => void;
}

const BarcelonaMap: React.FC<BarcelonaMapProps> = ({ gridPoints, selected, onToggle }) => (
  <MapContainer
    center={MAP_CENTER}
    zoom={MAP_ZOOM}
    style={{ width: '100%', height: '100%' }}
    zoomControl
  >
    <TileLayer
      attribution='© <a href="https://carto.com/">CARTO</a> · © <a href="https://openstreetmap.org">OpenStreetMap</a>'
      url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      subdomains="abcd"
      maxZoom={19}
    />
    <DistrictPolygons />
    <GridMarkers points={gridPoints} selected={selected} onToggle={onToggle} />
  </MapContainer>
);

export default BarcelonaMap;
