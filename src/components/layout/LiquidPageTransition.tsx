'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Sparkles } from 'lucide-react';

const ROUTE_META: Record<string, { badge: string; title: string; subtitle: string }> = {
  '/gold': {
    badge: 'Gold Bullion & Vault Specimen',
    title: 'Gold Inventory',
    subtitle: 'Synchronizing live 24K vault holdings & spot telemetry...'
  },
  '/gold-sale': {
    badge: 'Branch Gold Sales Counter',
    title: 'Gold Sale Counter',
    subtitle: 'Preparing branch-locked barcode terminal & daily ledger...'
  },
  '/diamonds': {
    badge: 'Certified Precious Gemstones',
    title: 'Diamond Inventory',
    subtitle: 'Loading GIA / IGI certified solitaire & carat analytics...'
  },
  '/branches': {
    badge: '14-Branch Live Telemetry',
    title: 'Branch Status & Audit',
    subtitle: 'Checking live branch transfers & barcode verification...'
  },
  '/admin': {
    badge: 'Master Vault Governance',
    title: 'Admin Control Center',
    subtitle: 'Loading executive ledger, sales reports & security controls...'
  }
};

interface RouteStageProps {
  pathname: string;
  durationMs: number;
  children: React.ReactNode;
}

function RouteGlassStage({ pathname, durationMs, children }: RouteStageProps) {
  const meta = ROUTE_META[pathname] || ROUTE_META['/gold'];
  const [phase, setPhase] = useState<'skeleton' | 'ready'>('skeleton');
  const [typedCount, setTypedCount] = useState<number>(3);

  useEffect(() => {
    const fullLen = meta.title.length;
    const stepMs = Math.max(18, Math.floor((durationMs * 0.65) / Math.max(fullLen, 1)));

    const typingTimer = window.setInterval(() => {
      setTypedCount(prev => {
        if (prev >= fullLen) {
          window.clearInterval(typingTimer);
          return fullLen;
        }
        return prev + 1;
      });
    }, stepMs);

    const revealTimer = window.setTimeout(() => {
      setPhase('ready');
    }, durationMs);

    return () => {
      window.clearInterval(typingTimer);
      window.clearTimeout(revealTimer);
    };
  }, [durationMs, meta.title.length]);

  if (phase === 'skeleton') {
    return (
      <div className="flex-1 flex flex-col px-4 sm:px-6 md:px-8 pt-5 pb-10 max-w-7xl mx-auto w-full gap-6 select-none">
        {/* Top Ticker Glass Pill Skeleton */}
        <div className="h-10 w-full rounded-xl liquid-skeleton-card animate-skeleton-pop flex items-center px-4 gap-3">
          <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
          <div className="h-2.5 w-24 rounded-full bg-slate-900/15" />
          <div className="h-2.5 w-48 rounded-full bg-slate-900/10 hidden sm:block" />
        </div>

        {/* Streaming Typewriter Heading (just like OPENING.mp4) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1 animate-skeleton-pop">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fed65b]/25 border border-[#fed65b]/60 text-[#735c00] text-[10px] font-mono font-bold uppercase tracking-wider mb-2 shadow-xs">
              <Sparkles className="w-3 h-3 text-[#d4af37]" />
              <span>{meta.badge}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight font-headline flex items-center">
              <span>{meta.title.slice(0, typedCount)}</span>
              <span className="inline-block w-[3px] h-7 ml-1 rounded-full bg-[#d4af37] animate-pulse" />
            </h1>
            <p className="text-xs text-slate-500 font-mono mt-1">{meta.subtitle}</p>
          </div>

          <div className="hidden sm:flex items-center gap-2.5">
            <div className="h-9 w-36 rounded-xl liquid-skeleton-card" />
            <div className="h-9 w-32 rounded-xl liquid-skeleton-card" />
          </div>
        </div>

        {/* Row of 4 Tactile Liquid Glass Stat Skeleton Cards (exact OPENING.mp4 layout) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map(idx => (
            <div
              key={idx}
              style={{ animationDelay: `${idx * 65}ms` }}
              className="h-32 rounded-2xl liquid-skeleton-card p-5 flex flex-col justify-between animate-skeleton-pop"
            >
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-24 rounded-full bg-slate-900/12" />
                <div className="w-9 h-9 rounded-xl bg-white/65 border border-white/80 shadow-xs" />
              </div>
              <div className="space-y-2">
                <div className="h-7 w-28 rounded-lg bg-slate-900/14" />
                <div className="h-2.5 w-20 rounded-full bg-[#d4af37]/25" />
              </div>
            </div>
          ))}
        </div>

        {/* Frosted Filter Bar Skeleton */}
        <div
          style={{ animationDelay: '180ms' }}
          className="h-16 rounded-2xl liquid-skeleton-card px-5 flex items-center justify-between gap-4 animate-skeleton-pop"
        >
          <div className="h-9 w-64 rounded-xl bg-white/55 border border-white/80" />
          <div className="hidden md:flex items-center gap-3">
            <div className="h-8 w-28 rounded-xl bg-white/55 border border-white/80" />
            <div className="h-8 w-28 rounded-xl bg-white/55 border border-white/80" />
            <div className="h-8 w-24 rounded-xl bg-white/55 border border-white/80" />
          </div>
        </div>

        {/* Bento Workspace / Ledger Cards Skeleton (exact OPENING.mp4 lower grid) */}
        <div
          style={{ animationDelay: '240ms' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-skeleton-pop"
        >
          {[0, 1, 2].map(card => (
            <div
              key={card}
              className="h-44 rounded-2xl liquid-skeleton-card p-5 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="h-3 w-28 rounded-full bg-slate-900/14" />
                  <div className="h-5 w-14 rounded-full bg-[#fed65b]/30" />
                </div>
                <div className="h-2.5 w-40 rounded-full bg-slate-900/10" />
              </div>
              <div className="space-y-2 pt-4 border-t border-white/60">
                <div className="h-2.5 w-full rounded-full bg-slate-900/10" />
                <div className="h-2.5 w-3/4 rounded-full bg-slate-900/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-page liquid-page-ready flex-1 flex flex-col">
      {children}
    </div>
  );
}

export function LiquidPageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/gold';
  const visitedRef = useRef<boolean>(false);
  const [initialBootDone, setInitialBootDone] = useState<boolean>(false);

  useEffect(() => {
    visitedRef.current = true;
    const t = window.setTimeout(() => setInitialBootDone(true), 800);
    return () => window.clearTimeout(t);
  }, []);

  // Slightly richer opening duration on initial website open, crisp & fast on tab switches
  const durationMs = initialBootDone ? 440 : 740;

  return (
    <RouteGlassStage key={pathname} pathname={pathname} durationMs={durationMs}>
      {children}
    </RouteGlassStage>
  );
}
