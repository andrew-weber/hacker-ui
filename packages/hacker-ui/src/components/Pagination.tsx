import React from 'react';

export type PaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
};

export function Pagination({ page, totalPages, onChange, className = '' }: PaginationProps) {
  const go = (p: number) => () => onChange(Math.max(1, Math.min(totalPages, p)));
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 7);
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button onClick={go(page - 1)} className="rounded-md border border-base-300 px-2 py-1 text-sm hover:bg-white/5" disabled={page <= 1}>
        Prev
      </button>
      {pages.map(p => (
        <button
          key={p}
          onClick={go(p)}
          className={`rounded-md border px-2 py-1 text-sm ${p === page ? 'border-primary text-primary bg-primary/10' : 'border-base-300 hover:bg-white/5'}`}
        >
          {p}
        </button>
      ))}
      <button onClick={go(page + 1)} className="rounded-md border border-base-300 px-2 py-1 text-sm hover:bg-white/5" disabled={page >= totalPages}>
        Next
      </button>
    </div>
  );
}
