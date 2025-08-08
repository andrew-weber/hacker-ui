import React from 'react';

export type DividerProps = { label?: React.ReactNode; className?: string };

export function Divider({ label, className = '' }: DividerProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="h-px flex-1 bg-base-300/70" />
      {label && <span className="text-xs text-green-200/70">{label}</span>}
      <div className="h-px flex-1 bg-base-300/70" />
    </div>
  );
}
