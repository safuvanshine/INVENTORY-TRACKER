'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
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
    <motion.aside
      initial={{ opacity: 0, x: -16, filter: 'blur(8px)' }}
      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="hidden md:flex flex-col fixed left-3 top-3 bottom-3 w-[238px] rounded-[28px] ios-liquid-glass z-50 select-none overflow-hidden"
    >
      {/* Brand Header with Official Logo in Raised Glass Capsule */}
      <div className="p-3.5 pb-2.5 border-b border-white/70">
        <Link
          href="/gold"
          className="flex flex-col items-center group rounded-2xl bg-white/95 backdrop-blur-xl px-4 py-3 border border-white shadow-[inset_0_1px_0_#fff,0_4px_12px_rgba(15,23,42,0.04)]"
        >
          <div className="relative w-full h-24 flex items-center justify-center">
            <Image
              src="/shine-brand-logo.png"
              alt="Shine Gold & Diamonds Logo"
              fill
              priority
              sizes="200px"
              className="object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>
      </div>

      {/* Navigation Links with Apple Shared-Layout Sliding Liquid Pill */}
      <div className="flex flex-col flex-1 py-3 px-3 gap-1 overflow-y-auto custom-scrollbar">
        <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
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
                'flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-colors duration-200 group relative z-10',
                isBranchAlert
                  ? 'moving-red-light-inner bg-white text-slate-900 font-bold'
                  : isActive
                  ? 'text-[#735c00] font-bold'
                  : 'text-slate-600 hover:bg-white/50 hover:text-slate-900'
              )}
            >
              {/* Smooth Sliding Apple Spring Liquid Glass Capsule */}
              {isActive && !isBranchAlert && (
                <motion.span
                  layoutId="sidebar-active-liquid-pill"
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 32,
                    mass: 0.8
                  }}
                  className="absolute inset-0 rounded-2xl bg-white/92 border border-white border-l-4 border-l-[#d4af37] shadow-[inset_0_1px_0_#fff,0_6px_16px_rgba(15,23,42,0.06)] -z-10"
                />
              )}

              <div className="flex items-center gap-3 relative z-10">
                <Icon
                  className={cn(
                    'w-4 h-4 transition-colors',
                    isActive ? 'text-[#d4af37]' : 'text-slate-600 group-hover:text-slate-900'
                  )}
                />
                <span className="text-[13px]">{item.name}</span>
              </div>

              {isBranchAlert ? (
                <span className="relative z-10 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold tracking-wider uppercase bg-slate-900 text-[#fed65b]">
                  {incomingTransfersCount} NEW
                </span>
              ) : (
                item.badge && (
                  <span
                    className={cn(
                      'relative z-10 text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold tracking-wider uppercase transition-colors',
                      isActive
                        ? 'bg-[#fed65b]/30 text-[#735c00] border border-[#fed65b]/50'
                        : 'bg-slate-200/70 text-slate-500 group-hover:bg-slate-200'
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

        {/* Ask RUBY AI Assistant Quick Trigger Banner */}
        <div className="mt-3 mx-0.5">
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('open-ai-assistant'));
              }
            }}
            className="w-full p-3 rounded-2xl bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white border border-rose-500/40 hover:border-rose-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_20px_rgba(15,23,42,0.18)] flex items-center gap-2.5 text-left group transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-600 via-red-600 to-[#fed65b] flex items-center justify-center text-white shrink-0 shadow-sm">
              <Gem className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold font-headline text-white group-hover:text-rose-200 transition-colors flex items-center justify-between">
                <span>Ask RUBY</span>
                <span className="text-[9px] font-mono font-normal text-slate-400 bg-slate-800 px-1 rounded">
                  ⌘K
                </span>
              </p>
              <p className="text-[10px] text-slate-400 font-mono truncate">AI Copilot • Gemini</p>
            </div>
          </button>
        </div>

        {/* Vault Quick Telemetry Liquid Glass Widget */}
        <div className="mt-3 mx-0.5 p-3.5 rounded-2xl bg-white/75 backdrop-blur-xl border border-white/95 shadow-[inset_0_1px_0_#fff,0_4px_14px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-2">
            <span>Vault Holdings</span>
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">Fine Gold</span>
              <span className="font-mono font-bold text-slate-900">
                {totalGoldWeightKg.toFixed(2)} <span className="text-[10px] font-normal text-slate-400">g</span>
              </span>
            </div>
            <div className="w-full bg-slate-200/70 rounded-full h-1.5 overflow-hidden">
              <div className="bg-[#d4af37] h-full rounded-full" style={{ width: '74%' }} />
            </div>

            <div className="flex justify-between items-center text-xs pt-1">
              <span className="text-slate-500">Diamonds</span>
              <span className="font-mono font-bold text-slate-900">
                {totalDiamondCarats.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">ct</span>
              </span>
            </div>
            <div className="w-full bg-slate-200/70 rounded-full h-1.5 overflow-hidden">
              <div className="bg-[#065f46] h-full rounded-full" style={{ width: '82%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Vault Status Capsule */}
      <div className="p-3 border-t border-white/70 bg-white/55 backdrop-blur-md">
        <div className="flex items-center gap-3 px-1">
          <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-xs">
            <Lock className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs font-semibold text-slate-900 truncate">Secured Level 4</p>
            </div>
            <p className="text-[11px] text-slate-500 font-mono">14 Branches Sync</p>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
