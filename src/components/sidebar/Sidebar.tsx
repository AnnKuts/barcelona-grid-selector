import React from 'react';
import { DISTRICTS } from '../../constants/districts';
import type { DistrictKey, GridPoint } from '../../types';
import styles from './Sidebar.module.css';

interface SidebarProps {
  gridCount: number;
  selectedCount: number;
  selectedPoints: GridPoint[];
  selectedDistricts: Set<DistrictKey>;
  radiusM: number;
  onToggleDistrict: (key: DistrictKey) => void;
  onRadiusChange: (m: number) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
  onCopyCSV: () => void;
  onDownloadCSV: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  gridCount,
  selectedCount,
  selectedPoints,
  selectedDistricts,
  radiusM,
  onToggleDistrict,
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
        <p className={styles.hint}>Click to enable / disable a district</p>
        <ul className={styles.districtList}>
          {Object.values(DISTRICTS).map((d) => {
            const active = selectedDistricts.has(d.key as DistrictKey);
            return (
              <li key={d.key}>
                <button
                  className={`${styles.districtToggle} ${active ? styles.districtActive : ''}`}
                  style={active ? { borderColor: d.color, boxShadow: `0 0 0 1px ${d.color}22` } : {}}
                  onClick={() => onToggleDistrict(d.key as DistrictKey)}
                >
                  <span
                    className={styles.dot}
                    style={{ background: active ? d.color : 'var(--text-muted)' }}
                  />
                  <span className={styles.districtName}>{d.name}</span>
                  {active && (
                    <span className={styles.districtCount} style={{ color: d.color }}>
                      {countByDistrict(d.key as DistrictKey)} sel
                    </span>
                  )}
                  {!active && (
                    <span className={styles.districtOff}>off</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Search Radius</h2>
        <p className={styles.hint}>Smaller radius → more points, larger → fewer</p>
        <div className={styles.controlGroup}>
          <div className={styles.controlRow}>
            <label htmlFor="radiusInput" className={styles.controlLabel}>
              Radius
            </label>
            <div className={styles.radiusInputWrap}>
              <input
                id="radiusInput"
                type="number"
                min={100}
                max={3000}
                step={50}
                value={radiusM}
                onChange={(e) => onRadiusChange(Math.max(100, Math.min(3000, Number(e.target.value))))}
                className={styles.numberInput}
              />
              <span className={styles.unit}>m</span>
            </div>
          </div>
          <div className={styles.radiusPresets}>
            {[500, 700, 1000, 1500].map((r) => (
              <button
                key={r}
                className={`${styles.presetBtn} ${radiusM === r ? styles.presetActive : ''}`}
                onClick={() => onRadiusChange(r)}
              >
                {r}m
              </button>
            ))}
          </div>
        </div>
        <div className={styles.coverageNote}>
          Grid spacing: ~{Math.round(radiusM * 0.85)} m · ~{gridCount} points generated
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Selection</h2>
        <div className={styles.btnStack}>
          <button className={`${styles.btn} ${styles.btnSecondary}`} onClick={onSelectAll}>
            Select All Points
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
            <span className={styles.statLabel}>Generated</span>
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
