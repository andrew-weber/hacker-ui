import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'neutral' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

type CommonProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  disabled?: boolean;
};

type ButtonAsButton = CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };
type ButtonAsLink = CommonProps & React.AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a'; href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function classesFor(variant: ButtonVariant, size: ButtonSize, disabled?: boolean) {
  const base = 'inline-flex items-center justify-center rounded-md border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neon/40';
  const sizes: Record<ButtonSize, string> = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2 text-base',
  };
  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-primary text-black border-primary/30 hover:bg-primary/90 disabled:opacity-60',
    secondary: 'bg-secondary text-black border-secondary/30 hover:bg-secondary/90 disabled:opacity-60',
    accent: 'bg-accent text-black border-accent/30 hover:bg-accent/90 disabled:opacity-60',
    neutral: 'bg-base-300 text-green-200 border-base-300 hover:bg-base-300/80 disabled:opacity-60',
    outline: 'bg-transparent text-primary border-primary hover:bg-primary/10 disabled:opacity-60',
    ghost: 'bg-transparent text-neon border-transparent hover:bg-white/5 disabled:opacity-60',
  };
  return [base, sizes[size], variants[variant], disabled ? 'cursor-not-allowed' : ''].join(' ').trim();
}

export function Button(props: ButtonProps) {
  const { as = 'button', variant = 'primary', size = 'md', className = '', disabled, children, ...rest } = props as any;
  const cls = `${classesFor(variant, size, disabled)} ${className}`.trim();
  if (as === 'a') {
    const aProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a {...aProps} className={cls} aria-disabled={disabled}>
        {children}
      </a>
    );
  }
  const bProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button {...bProps} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}
