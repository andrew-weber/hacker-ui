import React from 'react';

export type GlitchTextProps = {
  children: React.ReactNode;
  className?: string;
};

export function GlitchText({ children, className = '' }: GlitchTextProps) {
  const base = 'relative inline-block text-neon';
  return (
    <span className={`${base} ${className}`}>
      <span aria-hidden className="absolute left-0 top-0 translate-x-0.5 text-crt opacity-20 mix-blend-screen" style={{ clipPath: 'inset(0 0 20% 0)' }}>
        {children}
      </span>
      <span aria-hidden className="absolute left-0 top-0 -translate-x-0.5 text-terminal opacity-20 mix-blend-screen" style={{ clipPath: 'inset(20% 0 0 0)' }}>
        {children}
      </span>
      <span className="relative">{children}</span>
    </span>
  );
}
