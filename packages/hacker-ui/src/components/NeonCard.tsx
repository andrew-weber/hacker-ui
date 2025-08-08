import React from 'react';

export type NeonCardProps = {
  title?: string;
  children?: React.ReactNode;
  className?: string;
};

export function NeonCard({ title, children, className = '' }: NeonCardProps) {
  return (
    <div className={`scanlines rounded-md border border-neon/25 bg-black/30 p-4 ${className}`}>
      {title && (
        <div className="mb-2 font-mono text-neon/80">
          ▊▊ {title}
        </div>
      )}
      <div className="text-sm text-green-200/85">{children}</div>
    </div>
  );
}
