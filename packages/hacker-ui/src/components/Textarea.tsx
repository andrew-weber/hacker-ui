import React from 'react';

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  className?: string;
};

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className = '', ...rest },
  ref
) {
  return (
    <textarea
      ref={ref}
      {...rest}
      className={`w-full rounded-md border border-neon/20 bg-black/40 px-3 py-2 text-green-200 placeholder-green-200/40 outline-none focus:border-neon/50 ${className}`}
    />
  );
});
