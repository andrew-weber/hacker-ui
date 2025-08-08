import React from 'react';

export type ToggleProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
};

export function Toggle({ className = '', ...rest }: ToggleProps) {
  return (
    <label className={`relative inline-flex cursor-pointer items-center ${className}`}>
      <input type="checkbox" className="peer sr-only" {...rest} />
      <span className="h-5 w-9 rounded-full bg-base-300 transition-colors peer-checked:bg-primary/80" />
      <span className="pointer-events-none absolute ml-1 h-3 w-3 translate-x-0 rounded-full bg-white transition-transform peer-checked:translate-x-4" />
    </label>
  );
}
