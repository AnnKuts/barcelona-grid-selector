import React from 'react';
import { Polygon, Tooltip } from 'react-leaflet';
import { DISTRICTS } from '../../constants/districts';

const DistrictPolygons: React.FC = () => (
  <>
    {Object.values(DISTRICTS).map((d) => (
      <Polygon
        key={d.key}
        positions={d.polygon}
        pathOptions={{
          color: d.color,
          weight: 2,
          dashArray: '6 4',
          fillColor: d.fillColor,
          fillOpacity: d.fillOpacity,
        }}
      >
        <Tooltip sticky className="district-tooltip">
          <strong>{d.name}</strong>
          <br />
          <small style={{ opacity: 0.55 }}>OSM boundary · click grid points to select</small>
        </Tooltip>
      </Polygon>
    ))}
  </>
);

export default DistrictPolygons;
