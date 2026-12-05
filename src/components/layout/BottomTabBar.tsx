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
      className="md:hidden fixed bottom-0 inset-x-0 z-50 ios-glass border-t border-slate-200/80 pb-safe"
      aria-label="Main navigation"
    >
      <div className="flex items-stretch justify-around px-1 pt-1.5 pb-1">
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
                  'relative px-3 py-0.5 rounded-full transition-colors',
                  active ? 'bg-[#0f172a] text-[#fed65b] shadow-sm' : 'text-slate-500'
                )}
              >
                <Icon
                  className={cn(
                    'w-[22px] h-[22px] transition-colors',
                    active ? 'text-[#fed65b]' : 'text-slate-500'
                  )}
                  strokeWidth={active ? 2.3 : 1.8}
                />
                {alert && (
                  <span className="absolute -top-1 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {incoming}
                  </span>
                )}
              </span>
              <span
                className={cn(
                  'text-[10px] font-semibold leading-tight',
                  active ? 'text-[#0f172a] font-bold' : 'text-slate-500'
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
