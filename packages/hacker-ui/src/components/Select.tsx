import React from 'react';

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  className?: string;
};

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className = '', children, ...rest },
  ref
) {
  return (
    <div className={`relative inline-block w-full`}>
      <select
        ref={ref}
        {...rest}
        className={`appearance-none w-full rounded-md border border-neon/20 bg-black/40 px-3 py-2 pr-9 outline-none focus:border-neon/50 ${className}`}
      >
        {children}
      </select>
      <svg
        aria-hidden
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neon/80"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.2l3.71-2.97a.75.75 0 0 1 1.04 1.08l-4.24 3.39a.75.75 0 0 1-.94 0L5.21 8.31a.75.75 0 0 1 .02-1.1z" />
      </svg>
    </div>
  );
});
