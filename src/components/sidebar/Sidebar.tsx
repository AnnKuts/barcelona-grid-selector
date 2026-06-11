import React from 'react';
import { DISTRICTS } from '../../constants/districts';
import type { DistrictKey } from '../../types';
import type { GridPoint } from '../../types';
import styles from './Sidebar.module.css';

interface SidebarProps {
  gridCount: number;
  selectedCount: number;
  selectedPoints: GridPoint[];
  spacingM: number;
  radiusM: number;
  onSpacingChange: (m: number) => void;
  onRadiusChange: (m: number) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
  onCopyCSV: () => void;
  onDownloadCSV: () => void;
}

const SPACING_MIN = 300;
const SPACING_MAX = 1500;
const SPACING_STEP = 50;

const Sidebar: React.FC<SidebarProps> = ({
  gridCount,
  selectedCount,
  selectedPoints,
  spacingM,
  radiusM,
  onSpacingChange,
  onRadiusChange,
  onSelectAll,
  onClearAll,
  onCopyCSV,
  onDownloadCSV,
}) => {
  const countByDistrict = (key: DistrictKey) =>
    selectedPoints.filter((p) => p.district === key).length;

  return (
    <aside className={styles.sidebar}>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Districts</h2>
        <ul className={styles.districtList}>
          {Object.values(DISTRICTS).map((d) => (
            <li key={d.key} className={styles.districtItem}>
              <span className={styles.dot} style={{ background: d.color }} />
              <span className={styles.districtName}>{d.name}</span>
              <span className={styles.districtCount}>
                {countByDistrict(d.key as DistrictKey)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Grid Settings</h2>

        <div className={styles.controlGroup}>
          <div className={styles.controlRow}>
            <span className={styles.controlLabel}>Grid spacing</span>
            <span className={styles.controlValue}>{spacingM} m</span>
          </div>
          <input
            id="spacingSlider"
            type="range"
            min={SPACING_MIN}
            max={SPACING_MAX}
            step={SPACING_STEP}
            value={spacingM}
            onChange={(e) => onSpacingChange(Number(e.target.value))}
            className={styles.slider}
          />
        </div>

        <div className={styles.controlGroup} style={{ marginTop: 14 }}>
          <div className={styles.controlRow}>
            <label htmlFor="radiusInput" className={styles.controlLabel}>
              Search radius (m)
            </label>
            <input
              id="radiusInput"
              type="number"
              min={100}
              max={3000}
              step={50}
              value={radiusM}
              onChange={(e) => onRadiusChange(Number(e.target.value))}
              className={styles.numberInput}
            />
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Selection</h2>
        <div className={styles.btnStack}>
          <button className={`${styles.btn} ${styles.btnSecondary}`} onClick={onSelectAll}>
            Select All Visible
          </button>
          <button className={`${styles.btn} ${styles.btnDanger}`} onClick={onClearAll}>
            Clear Selection
          </button>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Summary</h2>
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{selectedCount}</span>
            <span className={styles.statLabel}>Selected</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{gridCount}</span>
            <span className={styles.statLabel}>Grid pts</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Export</h2>
        <div className={styles.btnStack}>
          <button className={`${styles.btn} ${styles.btnSuccess}`} onClick={onCopyCSV}>
            📋 Copy CSV
          </button>
          <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={onDownloadCSV}>
            ⬇ Download CSV
          </button>
        </div>
      </section>

    </aside>
  );
};

export default Sidebar;
