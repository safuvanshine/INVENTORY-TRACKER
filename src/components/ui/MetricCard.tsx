'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtext?: string;
  trend?: {
    value: string;
    positive?: boolean;
  };
  icon: React.ReactNode;
  accentColor?: 'gold' | 'navy' | 'emerald' | 'crimson';
  extraContent?: React.ReactNode;
  className?: string;
}

function useAnimatedValue(raw: string | number): string | number {
  const [display, setDisplay] = useState<string | number>(raw);

  useEffect(() => {
    const str = String(raw);
    const cleaned = str.replace(/,/g, '').trim();
    if (!/^-?\d+(\.\d+)?$/.test(cleaned)) {
      const id = window.requestAnimationFrame(() => setDisplay(raw));
      return () => window.cancelAnimationFrame(id);
    }

    const target = parseFloat(cleaned);
    const decimals = cleaned.includes('.') ? cleaned.split('.')[1].length : 0;
    const hasCommas = str.includes(',');
    const duration = 700;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 5);
      const current = target * eased;

      const formatted = hasCommas
        ? current.toLocaleString('en-US', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
          })
        : current.toFixed(decimals);

      setDisplay(t >= 1 ? raw : formatted);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [raw]);

  return display;
}

export function MetricCard({
  title,
  value,
  unit,
  subtext,
  trend,
  icon,
  accentColor = 'gold',
  extraContent,
  className
}: MetricCardProps) {
  const animatedValue = useAnimatedValue(value);

  const accentBgs = {
    gold: 'bg-[#fed65b]/12 group-hover:scale-110 text-[#d4af37]',
    navy: 'bg-[#131b2e]/10 group-hover:scale-110 text-[#0f172a]',
    emerald: 'bg-[#065f46]/10 group-hover:scale-110 text-[#065f46]',
    crimson: 'bg-[#ba1a1a]/10 group-hover:scale-110 text-[#ba1a1a]'
  };

  const iconColors = {
    gold: 'text-[#d4af37]',
    navy: 'text-[#0f172a]',
    emerald: 'text-[#065f46]',
    crimson: 'text-[#ba1a1a]'
  };

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.005 }}
      whileTap={{ scale: 0.992 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28, mass: 0.8 }}
      className={cn(
        'ios-liquid-glass rounded-[18px] sm:rounded-[22px] p-3.5 sm:p-6 relative overflow-hidden group',
        className
      )}
    >
      {/* Decorative ambient bloom */}
      <div
        className={cn(
          'absolute right-0 top-0 w-24 h-24 sm:w-36 sm:h-36 rounded-bl-full -mr-8 -mt-8 sm:-mr-10 sm:-mt-10 transition-transform duration-500 pointer-events-none',
          accentBgs[accentColor]
        )}
      />

      <div className="flex justify-between items-start gap-2 mb-1.5 sm:mb-3 relative z-10">
        <h3 className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider font-mono leading-tight">
          {title}
        </h3>
        <div
          className={cn(
            'p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-white/80 border border-white shadow-[inset_0_1px_0_#fff,0_2px_8px_rgba(15,23,42,0.04)] transition-colors shrink-0 [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-5 sm:[&>svg]:h-5',
            iconColors[accentColor]
          )}
        >
          {icon}
        </div>
      </div>

      <div className="relative z-10 flex items-baseline gap-1.5 sm:gap-2 mt-0.5 sm:mt-1 flex-wrap">
        <span className="text-xl sm:text-3xl font-bold tracking-tight text-slate-900 font-headline font-tabular">
          {animatedValue}
        </span>
        {unit && <span className="text-xs sm:text-base text-slate-500 font-medium">{unit}</span>}
      </div>

      {trend && (
        <div className="mt-1.5 sm:mt-3 flex items-center gap-1 text-[10px] sm:text-xs font-semibold text-emerald-700 relative z-10 truncate">
          <span className="inline-block">↑</span>
          <span className="truncate">{trend.value}</span>
        </div>
      )}

      {subtext && !trend && (
        <div className="mt-1.5 sm:mt-3 text-[10px] sm:text-xs text-slate-500 font-medium relative z-10 truncate">
          {subtext}
        </div>
      )}

      {extraContent && (
        <div className="hidden sm:block mt-3 pt-3 border-t border-slate-200/60 relative z-10">
          {extraContent}
        </div>
      )}
    </motion.div>
  );
}
