import React from 'react';

export type TooltipProps = {
  content: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function Tooltip({ content, children, className = '' }: TooltipProps) {
  return (
    <span className={`group relative inline-block ${className}`}>
      {children}
      <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-black/80 px-2 py-1 text-xs text-green-200 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
        {content}
      </span>
    </span>
  );
}
