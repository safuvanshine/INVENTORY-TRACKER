'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Layers, ShoppingBag, Gem, MapPin, ShieldCheck } from 'lucide-react';
import { useInventory } from '@/context/InventoryContext';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const TABS = [
  { name: 'Gold', href: '/gold', icon: Layers },
  { name: 'Sale', href: '/gold-sale', icon: ShoppingBag },
  { name: 'Diamonds', href: '/diamonds', icon: Gem },
  { name: 'Branch', href: '/branches', icon: MapPin },
  { name: 'Admin', href: '/admin', icon: ShieldCheck }
];

export function BottomTabBar() {
  const pathname = usePathname();
  const { goldItems, diamondItems } = useInventory();
  const { isAdmin, currentUser } = useAuth();

  const incoming = React.useMemo(() => {
    const userBranch = (currentUser?.branch || '').trim().toUpperCase();
    const match = (to?: string) => !!to && (isAdmin || to.trim().toUpperCase() === userBranch);
    return (
      goldItems.filter(i => i.transferInfo && match(i.transferInfo.toBranch)).length +
      diamondItems.filter(i => i.transferInfo && match(i.transferInfo.toBranch)).length
    );
  }, [goldItems, diamondItems, currentUser, isAdmin]);

  const tabs = TABS.filter(t => t.href !== '/admin' || isAdmin);

  return (
    <nav
      className="md:hidden fixed bottom-2.5 inset-x-3 z-50 rounded-3xl liquid-glass pb-safe shadow-[0_16px_40px_rgba(15,23,42,0.18)]"
      aria-label="Main navigation"
    >
      <div className="flex items-stretch justify-around px-1.5 pt-1.5 pb-1">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const active = pathname === tab.href || (pathname === '/' && tab.href === '/gold');
          const alert = tab.href === '/branches' && incoming > 0;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 py-1 min-w-0 relative"
            >
              <span
                className={cn(
                  'relative px-3.5 py-1 rounded-full transition-all duration-250',
                  active
                    ? 'bg-gradient-to-b from-[#1e293b] to-[#0f172a] text-[#fed65b] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_12px_rgba(15,23,42,0.28)] scale-105'
                    : 'text-slate-600'
                )}
              >
                <Icon
                  className={cn(
                    'w-[21px] h-[21px] transition-colors',
                    active ? 'text-[#fed65b]' : 'text-slate-600'
                  )}
                  strokeWidth={active ? 2.3 : 1.8}
                />
                {alert && (
                  <span className="absolute -top-1 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center animate-pulse shadow-sm">
                    {incoming}
                  </span>
                )}
              </span>
              <span
                className={cn(
                  'text-[10px] font-semibold leading-tight',
                  active ? 'text-[#0f172a] font-bold' : 'text-slate-600'
                )}
              >
                {tab.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
