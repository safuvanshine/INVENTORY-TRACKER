'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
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
    <motion.nav
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="md:hidden fixed bottom-2.5 inset-x-3 z-50 rounded-[28px] ios-liquid-glass !bg-white/88 pb-safe shadow-[0_14px_36px_rgba(15,23,42,0.16)]"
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
              <span className="relative px-3.5 py-1 rounded-full">
                {/* Sliding iPhone Liquid Bubble */}
                {active && (
                  <motion.span
                    layoutId="mobile-tab-liquid-bubble"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 32,
                      mass: 0.75
                    }}
                    className="absolute inset-0 rounded-full bg-[#0f172a] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_10px_rgba(15,23,42,0.22)] -z-10"
                  />
                )}
                <Icon
                  className={cn(
                    'w-[21px] h-[21px] transition-colors relative z-10',
                    active ? 'text-[#fed65b]' : 'text-slate-500'
                  )}
                  strokeWidth={active ? 2.3 : 1.8}
                />
                {alert && (
                  <span className="absolute -top-1 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center animate-pulse z-20">
                    {incoming}
                  </span>
                )}
              </span>
              <span
                className={cn(
                  'text-[10px] font-semibold leading-tight transition-colors',
                  active ? 'text-[#0f172a] font-bold' : 'text-slate-500'
                )}
              >
                {tab.name}
              </span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
