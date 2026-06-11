import React from 'react';
import type { ToastVariant } from '../../hooks/useToast';
import styles from './Toast.module.css';

interface ToastProps {
  message: string;
  visible: boolean;
  variant: ToastVariant;
}

const Toast: React.FC<ToastProps> = ({ message, visible, variant }) => (
  <div
    role="status"
    aria-live="polite"
    className={`${styles.toast} ${visible ? styles.visible : ''} ${styles[variant]}`}
  >
    {message}
  </div>
);

export default Toast;
