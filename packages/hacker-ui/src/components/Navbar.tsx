import React from 'react';

export type NavbarProps = {
  left?: React.ReactNode;
  center?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
};

export function Navbar({ left, center, right, className = '' }: NavbarProps) {
  return (
    <nav className={`flex items-center justify-between rounded-md border border-base-300 bg-black/30 px-3 py-2 ${className}`}>
      <div className="min-w-0 shrink-0">{left}</div>
      <div className="mx-4 flex-1 text-center">{center}</div>
      <div className="min-w-0 shrink-0">{right}</div>
    </nav>
  );
}
