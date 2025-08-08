import React from 'react';

export type CheckboxProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
};

export function Checkbox({ className = '', ...rest }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      {...rest}
      style={{ accentColor: 'var(--glow)' }}
      className={`h-4 w-4 align-middle ${className}`}
    />
  );
}
