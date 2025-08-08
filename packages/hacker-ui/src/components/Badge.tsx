import React from 'react';

export type BadgeProps = {
  children: React.ReactNode;
  color?: 'primary' | 'secondary' | 'accent' | 'neutral';
  className?: string;
};

export function Badge({ children, color = 'primary', className = '' }: BadgeProps) {
  const colorCls: Record<Required<BadgeProps>['color'], string> = {
    primary: 'bg-primary text-black',
    secondary: 'bg-secondary text-black',
    accent: 'bg-accent text-black',
    neutral: 'bg-base-300 text-green-200',
  } as const;
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${colorCls[color]} ${className}`}>
      {children}
    </span>
  );
}
