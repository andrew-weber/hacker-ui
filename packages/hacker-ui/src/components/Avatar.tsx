import React from 'react';

export type AvatarProps = {
  src?: string;
  alt?: string;
  name?: string; // fallback initials
  size?: number; // px
  className?: string;
};

export function Avatar({ src, alt = '', name, size = 40, className = '' }: AvatarProps) {
  const initials = (name ?? '?')
    .split(' ')
    .map(s => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      className={`flex items-center justify-center overflow-hidden rounded-full border border-base-300 bg-base-200 text-green-200 ${className}`}
      style={{ width: size, height: size }}
    >
      {src ? <img src={src} alt={alt} className="h-full w-full object-cover" /> : <span className="text-xs">{initials}</span>}
    </div>
  );
}
