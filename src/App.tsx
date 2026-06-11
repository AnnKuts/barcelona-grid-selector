import React from 'react';
import { useGrid } from './hooks/useGrid';
import { useToast } from './hooks/useToast';
import { downloadCsvFile } from './utils/grid';
import BarcelonaMap from './components/map/BarcelonaMap';
import Sidebar from './components/sidebar/Sidebar';
import CsvPanel from './components/csv/CsvPanel';
import PointsTable from './components/table/PointsTable';
import Toast from './components/toast/Toast';
import styles from './App.module.css';

const App: React.FC = () => {
  const grid = useGrid();
  const toast = useToast();

  const handleCopyCSV = () => {
    if (!grid.csv) {
      toast.show('Nothing to copy — select some points first.', 'warn');
      return;
    }
    navigator.clipboard.writeText(grid.csv).then(() =>
      toast.show('CSV copied to clipboard!'),
    );
  };

  const handleDownloadCSV = () => {
    if (!grid.csv) {
      toast.show('Nothing to download — select some points first.', 'warn');
      return;
    }
    downloadCsvFile(grid.csv);
    toast.show('CSV downloaded!');
  };

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div>
          <div className={styles.logo}>Barcelona Grid Selector</div>
          <div className={styles.subtitle}>
            Search point planner · Eixample · Gràcia · Ciutat Vella
          </div>
        </div>
        <div className={styles.badge}>⚠ District boundaries are approximate</div>
      </header>

      <div className={styles.body}>
        <Sidebar
          gridCount={grid.gridPoints.length}
          selectedCount={grid.selectedPoints.length}
          selectedPoints={grid.selectedPoints}
          selectedDistricts={grid.selectedDistricts}
          radiusM={grid.radiusM}
          onToggleDistrict={grid.toggleDistrict}
          onRadiusChange={grid.setRadius}
          onSelectAll={grid.selectAll}
          onClearAll={grid.clearAll}
          onCopyCSV={handleCopyCSV}
          onDownloadCSV={handleDownloadCSV}
        />

        <div className={styles.main}>
          <div className={styles.mapWrapper}>
            <BarcelonaMap
              gridPoints={grid.gridPoints}
              selected={grid.selected}
              onToggle={grid.togglePoint}
            />
          </div>

          <CsvPanel
            csv={grid.csv}
            rowCount={grid.selectedPoints.length}
            onCopy={handleCopyCSV}
            onDownload={handleDownloadCSV}
          />
        </div>
      </div>

      <div className={styles.tableSection}>
        <h2 className={styles.tableTitle}>
          Selected Points
          {grid.selectedPoints.length > 0 && (
            <span className={styles.tableCount}>
              — {grid.selectedPoints.length} point{grid.selectedPoints.length !== 1 ? 's' : ''}
            </span>
          )}
        </h2>
        <PointsTable points={grid.selectedPoints} radiusM={grid.radiusM} />
      </div>

      <Toast message={toast.message} visible={toast.visible} variant={toast.variant} />
    </div>
  );
};

export default App;
