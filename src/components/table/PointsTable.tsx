import React from 'react';
import type { GridPoint } from '../../types';
import { DISTRICTS } from '../../constants/districts';
import type { DistrictKey } from '../../types';
import styles from './PointsTable.module.css';

interface PointsTableProps {
  points: GridPoint[];
  radiusM: number;
}

const PointsTable: React.FC<PointsTableProps> = ({ points, radiusM }) => {
  if (points.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>🗺</div>
        <p>Click grid points on the map to start selecting search coordinates.</p>
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>District</th>
            <th>Point ID</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Radius (m)</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {points.map((p) => {
            const d = DISTRICTS[p.district as DistrictKey];
            return (
              <tr key={p.id}>
                <td>
                  <span className={`${styles.pill} ${styles[d.pillClass]}`}>
                    {d.name}
                  </span>
                </td>
                <td>{p.id}</td>
                <td>{p.lat.toFixed(6)}</td>
                <td>{p.lng.toFixed(6)}</td>
                <td>{radiusM}</td>
                <td className={styles.notes}>—</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default PointsTable;
