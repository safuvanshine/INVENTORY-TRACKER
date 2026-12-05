import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  variant?: 'gold' | 'emerald' | 'navy' | 'crimson' | 'neutral' | 'in-transit';
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md';
}

export function Badge({ variant = 'neutral', children, icon, className, size = 'md' }: BadgeProps) {
  const variantStyles = {
    gold: 'bg-[#fed65b]/28 text-[#735c00] border border-[#fed65b]/65 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]',
    emerald: 'bg-[#065f46]/90 text-[#a6f2d1] border border-emerald-400/35 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]',
    navy: 'bg-[#0f172a]/90 text-[#dae2fd] border border-white/15 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]',
    crimson: 'bg-rose-500/15 text-[#93000a] border border-rose-400/40 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]',
    neutral: 'bg-white/65 text-[#45464d] border border-white/85 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]',
    'in-transit': 'bg-[#ffe088]/40 text-[#574500] border border-[#d4af37]/50 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]'
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 font-semibold tracking-wide uppercase',
    md: 'text-xs px-3 py-1 font-semibold tracking-wide'
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full transition-all',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
}
