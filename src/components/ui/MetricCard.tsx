'use client';

import React, { useEffect, useState } from 'react';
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
    const duration = 620;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth cubic-out easing
      const eased = 1 - Math.pow(1 - t, 3);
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

  const accentGlows = {
    gold: 'from-[#fed65b]/30 via-[#d4af37]/10 to-transparent',
    navy: 'from-[#0f172a]/18 via-slate-500/8 to-transparent',
    emerald: 'from-emerald-400/25 via-emerald-600/8 to-transparent',
    crimson: 'from-rose-400/25 via-rose-600/8 to-transparent'
  };

  const iconOrbs = {
    gold: 'bg-gradient-to-br from-[#fed65b]/35 to-white/80 text-[#9a7b10] border-[#fed65b]/60',
    navy: 'bg-gradient-to-br from-slate-200/80 to-white/85 text-[#0f172a] border-white',
    emerald: 'bg-gradient-to-br from-emerald-100/80 to-white/85 text-[#065f46] border-emerald-200/80',
    crimson: 'bg-gradient-to-br from-rose-100/80 to-white/85 text-[#ba1a1a] border-rose-200/80'
  };

  return (
    <div
      className={cn(
        'liquid-glass liquid-glass-hover rounded-2xl p-6 relative overflow-hidden group',
        className
      )}
    >
      {/* Top Specular Liquid Sheen Line */}
      <div className="absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-90 pointer-events-none" />

      {/* Decorative Refractive Ambient Corner Orb */}
      <div
        className={cn(
          'absolute -right-8 -top-8 w-40 h-40 rounded-full bg-gradient-to-bl blur-xl transition-transform duration-500 group-hover:scale-125 pointer-events-none',
          accentGlows[accentColor]
        )}
      />

      <div className="flex justify-between items-start mb-3 relative z-10">
        <h3 className="text-[11px] font-bold text-slate-600 uppercase tracking-wider font-mono">
          {title}
        </h3>
        <div
          className={cn(
            'p-2.5 rounded-xl border backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_12px_rgba(15,23,42,0.06)] transition-transform duration-300 group-hover:scale-105',
            iconOrbs[accentColor]
          )}
        >
          {icon}
        </div>
      </div>

      <div className="relative z-10 flex items-baseline gap-2 mt-1">
        <span className="text-3xl font-extrabold tracking-tight text-[#0f172a] font-headline font-tabular">
          {animatedValue}
        </span>
        {unit && <span className="text-base text-slate-500 font-semibold">{unit}</span>}
      </div>

      {trend && (
        <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/25 text-xs font-semibold text-emerald-800 relative z-10">
          <span className="inline-block">↑</span>
          <span>{trend.value}</span>
        </div>
      )}

      {subtext && !trend && (
        <div className="mt-3 text-xs text-slate-500 font-medium relative z-10">{subtext}</div>
      )}

      {extraContent && (
        <div className="mt-3.5 pt-3 border-t border-white/70 relative z-10">{extraContent}</div>
      )}
    </div>
  );
}
