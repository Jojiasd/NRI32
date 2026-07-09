import { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
}

export function Toast({ message, type = 'info' }: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), 4500);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!visible) return null;

  return (
    <div className={`fixed right-4 top-4 z-50 animate-fade-in rounded-2xl border ${
      type === 'success'
        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-200'
        : type === 'error'
        ? 'border-rose-500 bg-rose-500/10 text-rose-200'
        : 'border-slate-500 bg-slate-900/95 text-slate-100'
    } px-4 py-3 shadow-soft`}>
      {message}
    </div>
  );
}
