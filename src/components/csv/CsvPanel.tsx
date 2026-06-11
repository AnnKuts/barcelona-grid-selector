import React from 'react';
import styles from './CsvPanel.module.css';

interface CsvPanelProps {
  csv: string;
  rowCount: number;
  onCopy: () => void;
  onDownload: () => void;
}

const CsvPanel: React.FC<CsvPanelProps> = ({ csv, rowCount, onCopy, onDownload }) => (
  <div className={styles.panel}>
    <div className={styles.header}>
      <div className={styles.title}>
        CSV Output
        <span className={styles.badge}>{rowCount} row{rowCount !== 1 ? 's' : ''}</span>
      </div>
      <div className={styles.actions}>
        <button className={`${styles.btn} ${styles.btnSecondary}`} onClick={onCopy}>
          📋 Copy
        </button>
        <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={onDownload}>
          ⬇ Download
        </button>
      </div>
    </div>
    <div className={styles.body}>
      <textarea
        id="csvOutput"
        className={styles.textarea}
        readOnly
        value={csv}
        placeholder="Select grid points on the map to generate CSV…"
      />
    </div>
  </div>
);

export default CsvPanel;
