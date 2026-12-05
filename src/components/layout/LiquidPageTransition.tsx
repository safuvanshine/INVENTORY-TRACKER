'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { LiveTicker } from '@/components/layout/LiveTicker';

const ROUTE_META: Record<string, { badge: string; title: string; subtitle: string }> = {
  '/gold': {
    badge: 'Gold Bullion & Vault Specimen',
    title: 'Gold Inventory',
    subtitle: 'Loading live vault reserves & spot telemetry...'
  },
  '/gold-sale': {
    badge: 'Branch Gold Sales Counter',
    title: 'Gold Sale',
    subtitle: 'Loading branch barcode counter & daily sales...'
  },
  '/diamonds': {
    badge: 'Certified Precious Gemstones & Solitaires',
    title: 'Diamond Inventory',
    subtitle: 'Loading GIA / IGI certified gemstone ledger...'
  },
  '/branches': {
    badge: '14 Branches Sync',
    title: 'Branch Status',
    subtitle: 'Loading branch stock & verification workspace...'
  },
  '/admin': {
    badge: 'Executive Governance',
    title: 'Admin Control Center',
    subtitle: 'Loading master inventory, reports & controls...'
  }
};

interface RouteStageProps {
  pathname: string;
  durationMs: number;
  children: React.ReactNode;
}

function RouteLoadingStage({ pathname, durationMs, children }: RouteStageProps) {
  const meta = ROUTE_META[pathname] || ROUTE_META['/gold'];
  const [phase, setPhase] = useState<'loading' | 'ready'>('loading');
  const [typedCount, setTypedCount] = useState<number>(2);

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

  if (phase === 'loading') {
    return (
      <div className="flex flex-col min-h-screen bg-transparent select-none">
        <LiveTicker mode="all" />

        <div className="p-6 md:p-8 max-w-7xl mx-auto w-full flex-1 flex flex-col gap-6">
          {/* Streaming Typewriter Page Header (exact OPENING.mp4 style in original colors) */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 animate-skeleton-pop">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full bg-[#fed65b]/20 text-[#735c00] text-[10px] font-mono font-bold uppercase tracking-wider border border-[#fed65b]/50">
                  {meta.badge}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-headline flex items-center">
                <span>{meta.title.slice(0, typedCount)}</span>
                <span className="inline-block w-[2.5px] h-7 ml-1 rounded-full bg-[#0f172a] animate-pulse" />
              </h1>
              <p className="text-xs text-slate-500 font-mono mt-0.5">{meta.subtitle}</p>
            </div>

            <div className="hidden sm:flex items-center gap-2.5">
              <div className="h-9 w-36 rounded-2xl skeleton-shimmer-card" />
              <div className="h-9 w-32 rounded-2xl skeleton-shimmer-card" />
            </div>
          </div>

          {/* Row of 4 iOS Liquid Glass Skeleton Stat Cards (exact OPENING.mp4 layout) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map(idx => (
              <div
                key={idx}
                style={{ animationDelay: `${idx * 60}ms` }}
                className="h-32 rounded-[22px] skeleton-shimmer-card p-6 flex flex-col justify-between animate-skeleton-pop"
              >
                <div className="flex items-center justify-between">
                  <div className="h-2.5 w-24 rounded-full bg-slate-200/80" />
                  <div className="w-9 h-9 rounded-xl bg-white/80 border border-white" />
                </div>
                <div className="space-y-2">
                  <div className="h-7 w-24 rounded-lg bg-slate-200/80" />
                  <div className="h-2.5 w-20 rounded-full bg-slate-100" />
                </div>
              </div>
            ))}
          </div>

          {/* iOS Liquid Glass Filter Bar Skeleton */}
          <div
            style={{ animationDelay: '160ms' }}
            className="h-16 rounded-[22px] skeleton-shimmer-card px-4 flex items-center justify-between gap-4 animate-skeleton-pop"
          >
            <div className="h-9 w-64 rounded-full bg-white/75 border border-white" />
            <div className="hidden md:flex items-center gap-3">
              <div className="h-8 w-28 rounded-full bg-white/75 border border-white" />
              <div className="h-8 w-28 rounded-full bg-white/75 border border-white" />
              <div className="h-8 w-24 rounded-full bg-white/75 border border-white" />
            </div>
          </div>

          {/* Lower Content Cards Skeleton (exact OPENING.mp4 lower grid) */}
          <div
            style={{ animationDelay: '220ms' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-skeleton-pop"
          >
            {[0, 1, 2].map(card => (
              <div
                key={card}
                className="h-44 rounded-[22px] skeleton-shimmer-card p-5 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-28 rounded-full bg-slate-200/80" />
                    <div className="h-5 w-14 rounded-full bg-[#fed65b]/25" />
                  </div>
                  <div className="h-2.5 w-40 rounded-full bg-slate-100" />
                </div>
                <div className="space-y-2 pt-4 border-t border-white/80">
                  <div className="h-2.5 w-full rounded-full bg-slate-100" />
                  <div className="h-2.5 w-3/4 rounded-full bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return <div className="ios-glass-interface page-reveal-ready flex-1 flex flex-col">{children}</div>;
}

export function LiquidPageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/gold';
  const [initialBootDone, setInitialBootDone] = useState<boolean>(false);

  useEffect(() => {
    const t = window.setTimeout(() => setInitialBootDone(true), 780);
    return () => window.clearTimeout(t);
  }, []);

  const durationMs = initialBootDone ? 420 : 700;

  return (
    <RouteLoadingStage key={pathname} pathname={pathname} durationMs={durationMs}>
      {children}
    </RouteLoadingStage>
  );
}
