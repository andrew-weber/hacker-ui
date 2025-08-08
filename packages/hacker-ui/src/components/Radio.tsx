import React from 'react';

export type RadioProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
};

export function Radio({ className = '', ...rest }: RadioProps) {
  return (
    <input
      type="radio"
      {...rest}
      style={{ accentColor: 'var(--glow)' }}
      className={`h-4 w-4 align-middle ${className}`}
    />
  );
}
