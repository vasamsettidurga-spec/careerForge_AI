import React from 'react';
import { cn } from '@/lib/utils';

interface ProgressProps {
  value: number;
  max?: number;
  className?: string;
  color?: string;
}

export function Progress({ value, max = 100, className, color = 'bg-blue-500' }: ProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cn('w-full h-2 rounded-full bg-gray-800 overflow-hidden', className)}>
      <div
        className={cn('h-full transition-all duration-500 rounded-full', color)}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
