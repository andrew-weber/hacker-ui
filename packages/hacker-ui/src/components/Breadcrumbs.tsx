import React from 'react';

export type Crumb = { label: React.ReactNode; href?: string };
export type BreadcrumbsProps = { items: Crumb[]; className?: string };

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  return (
    <nav className={`text-sm ${className}`} aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 text-green-200/80">
        {items.map((c, idx) => (
          <li key={idx} className="flex items-center gap-2">
            {c.href ? (
              <a className="text-primary hover:underline" href={c.href}>
                {c.label}
              </a>
            ) : (
              <span>{c.label}</span>
            )}
            {idx < items.length - 1 && <span className="opacity-50">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
