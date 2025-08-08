import React from 'react';

export type AlertProps = {
  children: React.ReactNode;
  type?: 'info' | 'success' | 'warning' | 'error';
  className?: string;
};

export function Alert({ children, type = 'info', className = '' }: AlertProps) {
  const map: Record<NonNullable<AlertProps['type']>, string> = {
    info: 'border-sky-400/40 bg-sky-900/20 text-sky-200',
    success: 'border-emerald-400/40 bg-emerald-900/20 text-emerald-200',
    warning: 'border-amber-400/40 bg-amber-900/20 text-amber-200',
    error: 'border-rose-400/40 bg-rose-900/20 text-rose-200',
  };
  return (
    <div className={`rounded-md border p-3 ${map[type]} ${className}`}>{children}</div>
  );
}
