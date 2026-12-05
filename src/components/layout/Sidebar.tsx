'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Layers,
  Gem,
  MapPin,
  ShieldCheck,
  Lock,
  TrendingUp,
  ShoppingBag
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useInventory } from '@/context/InventoryContext';
import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    name: 'Gold Inventory',
    href: '/gold',
    icon: Layers,
    badge: '24K'
  },
  {
    name: 'Gold Sale',
    href: '/gold-sale',
    icon: ShoppingBag,
    badge: 'Sold'
  },
  {
    name: 'Diamond Inventory',
    href: '/diamonds',
    icon: Gem,
    badge: 'GIA'
  },
  {
    name: 'Branch Status',
    href: '/branches',
    icon: MapPin,
    badge: '14 Branches'
  },
  {
    name: 'Admin Section',
    href: '/admin',
    icon: ShieldCheck,
    badge: 'Live'
  }
];

export function Sidebar() {
  const pathname = usePathname();
  const { totalGoldWeightKg, totalDiamondCarats, goldItems, diamondItems } = useInventory();
  const { isAdmin, currentUser } = useAuth();

  const visibleNavItems = NAV_ITEMS.filter(item => item.href !== '/admin' || isAdmin);

  // Count incoming transfers waiting for the logged-in user's branch (or any branch for Admin)
  const incomingTransfersCount = React.useMemo(() => {
    const userBranch = (currentUser?.branch || '').trim().toUpperCase();
    const matchTransfer = (toBranch?: string) => {
      if (!toBranch) return false;
      if (isAdmin) return true;
      return toBranch.trim().toUpperCase() === userBranch;
    };
    const goldIncoming = goldItems.filter(i => i.transferInfo && matchTransfer(i.transferInfo.toBranch)).length;
    const diaIncoming = diamondItems.filter(i => i.transferInfo && matchTransfer(i.transferInfo.toBranch)).length;
    return goldIncoming + diaIncoming;
  }, [goldItems, diamondItems, currentUser, isAdmin]);

  return (
    <aside className="hidden md:flex flex-col fixed left-3 top-3 bottom-3 w-[238px] rounded-3xl liquid-glass-dark text-white z-50 select-none overflow-hidden">
      {/* Subtle internal golden ambient refraction */}
      <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-[#fed65b]/12 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-12 w-44 h-44 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

      {/* Brand Header with Luminous Glass Plaque */}
      <div className="p-3.5 pb-2 relative z-10">
        <Link
          href="/gold"
          className="flex flex-col items-center group rounded-2xl bg-white/95 backdrop-blur-xl px-4 py-2.5 border border-white shadow-[inset_0_1px_0_rgba(255,255,255,1),0_8px_20px_rgba(0,0,0,0.22)]"
        >
          <div className="relative w-full h-14 flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="Shine Gold & Diamonds Logo"
              fill
              priority
              className="object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="flex flex-col flex-1 py-3 px-3 gap-1.5 overflow-y-auto custom-scrollbar relative z-10">
        <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400/90 font-mono">
          Core Operations
        </div>

        {visibleNavItems.map(item => {
          const isActive = pathname === item.href || (pathname === '/' && item.href === '/gold');
          const Icon = item.icon;
          const isBranchAlert = item.href === '/branches' && incomingTransfersCount > 0;

          const linkContent = (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative',
                isBranchAlert
                  ? 'moving-red-light-inner bg-white text-slate-900 font-bold'
                  : isActive
                  ? 'liquid-glass-gold-active text-[#fed65b] font-bold'
                  : 'text-slate-300 hover:bg-white/8 hover:text-white'
              )}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={cn(
                    'w-4 h-4 transition-colors',
                    isBranchAlert
                      ? 'text-slate-900'
                      : isActive
                      ? 'text-[#fed65b]'
                      : 'text-slate-400 group-hover:text-white'
                  )}
                />
                <span className="text-[13px]">{item.name}</span>
              </div>

              {isBranchAlert ? (
                <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold tracking-wider uppercase bg-[#0f172a] text-[#fed65b]">
                  {incomingTransfersCount} NEW
                </span>
              ) : (
                item.badge && (
                  <span
                    className={cn(
                      'text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold tracking-wider uppercase',
                      isActive
                        ? 'bg-[#fed65b] text-[#0f172a] font-bold shadow-xs'
                        : 'bg-white/10 text-slate-300 border border-white/10 group-hover:bg-white/15'
                    )}
                  >
                    {item.badge}
                  </span>
                )
              )}
            </Link>
          );

          if (isBranchAlert) {
            return (
              <div key={item.href} className="moving-red-light-box my-0.5">
                {linkContent}
              </div>
            );
          }

          return linkContent;
        })}

        {/* Ask RUBY AI Assistant Liquid Glass Trigger */}
        <div className="mt-3 mx-0.5">
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('open-ai-assistant'));
              }
            }}
            className="w-full p-3 rounded-2xl bg-white/8 hover:bg-white/12 backdrop-blur-xl text-white border border-rose-400/35 hover:border-rose-400/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_24px_rgba(0,0,0,0.22)] flex items-center gap-2.5 text-left group transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-600 via-red-500 to-[#fed65b] flex items-center justify-center text-white shrink-0 shadow-md">
              <Gem className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold font-headline text-white group-hover:text-[#fed65b] transition-colors flex items-center justify-between">
                <span>Ask RUBY</span>
                <span className="text-[9px] font-mono font-normal text-slate-300 bg-white/10 px-1.5 py-0.5 rounded-md border border-white/10">
                  ⌘K
                </span>
              </p>
              <p className="text-[10px] text-slate-400 font-mono truncate">Voice & AI Copilot</p>
            </div>
          </button>
        </div>

        {/* Vault Quick Telemetry Liquid Glass Widget */}
        <div className="mt-3 mx-0.5 p-3.5 rounded-2xl bg-white/7 backdrop-blur-xl border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-300 font-mono mb-2.5">
            <span>Vault Holdings</span>
            <TrendingUp className="w-3.5 h-3.5 text-[#fed65b]" />
          </div>

          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300">Fine Gold</span>
              <span className="font-mono font-bold text-[#fed65b]">
                {totalGoldWeightKg.toFixed(2)} <span className="text-[10px] font-normal text-slate-400">g</span>
              </span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden p-[1px]">
              <div
                className="bg-gradient-to-r from-[#d4af37] to-[#fed65b] h-full rounded-full shadow-[0_0_10px_rgba(254,214,91,0.5)]"
                style={{ width: '74%' }}
              />
            </div>

            <div className="flex justify-between items-center text-xs pt-0.5">
              <span className="text-slate-300">Diamonds</span>
              <span className="font-mono font-bold text-emerald-300">
                {totalDiamondCarats.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">ct</span>
              </span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden p-[1px]">
              <div
                className="bg-gradient-to-r from-emerald-500 to-[#a6f2d1] h-full rounded-full shadow-[0_0_10px_rgba(166,242,209,0.4)]"
                style={{ width: '82%' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Vault Status Capsule */}
      <div className="p-3 relative z-10">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-white/7 border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
            <Lock className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
              <p className="text-xs font-semibold text-white truncate">Secured Level 4</p>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">14 Branches Live Sync</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
