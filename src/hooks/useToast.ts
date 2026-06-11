import { useState, useCallback, useRef } from 'react';

export type ToastVariant = 'success' | 'warn';

export interface ToastState {
  message: string;
  visible: boolean;
  variant: ToastVariant;
}

export interface ToastActions {
  show: (message: string, variant?: ToastVariant) => void;
}

export function useToast(durationMs = 2800): ToastState & ToastActions {
  const [state, setState] = useState<ToastState>({
    message: '',
    visible: false,
    variant: 'success',
  });
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback(
    (message: string, variant: ToastVariant = 'success') => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setState({ message, visible: true, variant });
      timerRef.current = setTimeout(
        () => setState((s) => ({ ...s, visible: false })),
        durationMs,
      );
    },
    [durationMs],
  );

  return { ...state, show };
}
