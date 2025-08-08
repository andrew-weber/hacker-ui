import React from 'react';

export type ProgressProps = {
  value: number; // 0..100
  className?: string;
};

export function Progress({ value, className = '' }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={`h-2 w-full rounded-md border border-neon/20 bg-black/40 ${className}`}>
      <div className="h-full rounded-md bg-primary" style={{ width: `${clamped}%` }} />
    </div>
  );
}
