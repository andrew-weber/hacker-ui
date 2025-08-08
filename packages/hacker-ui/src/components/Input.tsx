import React from 'react';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { className = '', ...rest },
  ref
) {
  return (
    <input
      ref={ref}
      {...rest}
      className={`w-full rounded-md border border-neon/20 bg-black/40 px-3 py-2 text-green-200 placeholder-green-200/40 outline-none focus:border-neon/50 ${className}`}
    />
  );
});
