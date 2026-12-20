'use client';

import React from 'react';
import { useInventory } from '@/context/InventoryContext';
import { ArrowUpRight, ArrowDownRight, ArrowRight, Activity } from 'lucide-react';

interface LiveTickerProps {
  mode?: 'gold' | 'diamonds' | 'all';
  pinned?: boolean;
}

export function LiveTicker({ mode: _mode = 'all', pinned = false }: LiveTickerProps) {
  const { tickerMovements } = useInventory();

  if (!pinned) return null;

  const repeatedMovements = [...tickerMovements, ...tickerMovements];

  return (
    <div className="px-2.5 sm:px-3 md:px-5 pt-1.5 md:pt-2 pb-1.5 md:pb-2">
      <div className="w-full rounded-[14px] md:rounded-[18px] bg-[#131b2e]/95 backdrop-blur-xl text-white border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_6px_18px_-6px_rgba(15,23,42,0.22)] h-8 md:h-10 flex items-center overflow-hidden select-none relative z-20">
        {/* Compact Label on Mobile, Full Label on Desktop */}
        <div className="flex items-center gap-1.5 px-2.5 sm:px-4 shrink-0 bg-[#131b2e] z-20 border-r border-[#3f465c]/40 h-full shadow-[4px_0_12px_rgba(19,27,46,0.8)]">
          <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#fed65b] animate-pulse" />
          <span className="text-[10px] md:text-[11px] font-mono font-bold text-[#fed65b] uppercase tracking-wider flex items-center gap-1">
            <Activity className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#d4af37] hidden sm:inline" />
            <span className="sm:hidden">LIVE</span>
            <span className="hidden sm:inline">Live Ticker</span>
          </span>
        </div>

        {/* Infinite ticker wrapper with gradient fades */}
        <div className="relative flex-1 overflow-hidden h-full flex items-center">
          <div className="absolute inset-y-0 left-0 w-6 md:w-10 bg-gradient-to-r from-[#131b2e] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-6 md:w-10 bg-gradient-to-l from-[#131b2e] to-transparent z-10 pointer-events-none" />

          <div className="animate-ticker items-center text-[11px] md:text-xs font-mono">
            {repeatedMovements.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="flex items-center mx-4 md:mx-6 shrink-0 gap-1.5 md:gap-2">
                {item.type === 'IN' && (
                  <span className="flex items-center text-[#a6f2d1] font-bold text-[10px] md:text-[11px]">
                    <ArrowUpRight className="w-3 h-3 md:w-3.5 md:h-3.5 mr-0.5" /> IN
                  </span>
                )}
                {item.type === 'OUT' && (
                  <span className="flex items-center text-rose-300 font-bold text-[10px] md:text-[11px]">
                    <ArrowDownRight className="w-3 h-3 md:w-3.5 md:h-3.5 mr-0.5" /> OUT
                  </span>
                )}
                {item.type === 'TR' && (
                  <span className="flex items-center text-[#fed65b] font-bold text-[10px] md:text-[11px]">
                    <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5 mr-0.5" /> TRANSIT
                  </span>
                )}
                {item.type === 'PRICE' && (
                  <span className="flex items-center text-[#fed65b] font-bold text-[10px] md:text-[11px]">
                    <Activity className="w-3 h-3 md:w-3.5 md:h-3.5 mr-0.5" /> SPOT
                  </span>
                )}

                <span className="font-bold text-white/90 bg-white/10 px-1.5 md:px-2 py-0.5 rounded-full text-[10px] md:text-[11px]">
                  {item.tagNo}
                </span>

                <span className="text-slate-300 text-[11px] md:text-xs">{item.description}</span>

                <span className="text-[10px] text-slate-400">({item.timeAgo})</span>
                <span className="text-slate-600 ml-3 md:ml-4 font-normal">◆</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
