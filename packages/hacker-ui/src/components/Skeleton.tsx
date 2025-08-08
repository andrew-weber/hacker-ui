import React from 'react';

export type SkeletonProps = { className?: string };

export function Skeleton({ className = '' }: SkeletonProps) {
  return <div className={`animate-pulse rounded-md bg-base-300/40 ${className}`} />;
}
