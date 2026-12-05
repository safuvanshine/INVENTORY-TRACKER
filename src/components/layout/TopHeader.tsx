'use client';

import React, { useState } from 'react';
import {
  Search,
  Bell,
  MapPin,
  Sparkles,
  X,
  Menu,
  Gem,
  LogOut
} from 'lucide-react';
import { useInventory } from '@/context/InventoryContext';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import Image from 'next/image';

export function TopHeader() {
  const {
    globalSearch,
    setGlobalSearch,
    selectedBranch,
    setSelectedBranch,
    branches,
    alerts,
    dismissAlert,
    goldSpotPrice,
    goldItems,
    diamondItems
  } = useInventory();
  const { currentUser, logout, isAdmin } = useAuth();

  const [showAlertMenu, setShowAlertMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const unreadAlertsCount = alerts.filter(a => !a.read).length;

  const incomingTransfersCount = React.useMemo(() => {
    const userBranch = (currentUser?.branch || '').trim().toUpperCase();
    const matchTransfer = (toBranch?: string) => {
      if (!toBranch) return false;
      if (isAdmin) return true;
      return toBranch.trim().toUpperCase() === userBranch;
    };
    const g = goldItems.filter(i => i.transferInfo && matchTransfer(i.transferInfo.toBranch)).length;
    const d = diamondItems.filter(i => i.transferInfo && matchTransfer(i.transferInfo.toBranch)).length;
    return g + d;
  }, [goldItems, diamondItems, currentUser, isAdmin]);

  return (
    <div className="sticky top-2.5 z-40 px-3 md:px-5 pt-[calc(env(safe-area-inset-top,0px)+0.25rem)]">
      <header className="min-h-14 w-full rounded-2xl liquid-glass flex items-center justify-between px-3.5 sm:px-5 py-2">
        {/* Mobile Brand Logo */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className={`hidden p-2 rounded-lg text-slate-600 hover:bg-white/60 relative ${
              incomingTransfersCount > 0 ? 'ring-2 ring-red-500 bg-red-50 text-red-700' : ''
            }`}
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link href="/gold" className="relative w-28 h-9 flex items-center">
            <Image
              src="/logo.png"
              alt="Shine Gold & Diamonds"
              fill
              className="object-contain"
            />
          </Link>
        </div>

        {/* Global Recessed Liquid Glass Search Capsule (Desktop) */}
        <div className="hidden md:flex flex-1 items-center max-w-md">
          <div className="relative w-full group">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0f172a] transition-colors" />
            <input
              type="text"
              value={globalSearch}
              onChange={e => setGlobalSearch(e.target.value)}
              placeholder="Search Tag No, Certificate, Brand, Vault..."
              className="w-full pl-10 pr-8 py-2 rounded-full liquid-glass-input text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all"
            />
            {globalSearch && (
              <button
                onClick={() => setGlobalSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Center / Right Tactile Glass Controls */}
        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          {/* Ask RUBY AI Assistant Quick Trigger */}
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('open-ai-assistant'));
              }
            }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-b from-[#1e293b] to-[#0f172a] text-[#fed65b] border border-rose-400/45 hover:border-rose-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_16px_rgba(15,23,42,0.22)] text-xs font-bold font-headline transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <Gem className="w-3.5 h-3.5 text-rose-400" />
            <span className="text-white">
              Ask <span className="text-rose-400">RUBY</span>
            </span>
          </button>

          {/* Spot Gold Liquid Glass Pill */}
          <div className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fed65b]/25 backdrop-blur-md border border-[#fed65b]/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] text-[#735c00] text-xs font-mono font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Spot AU:</span>
            <span className="font-bold font-mono">${goldSpotPrice.toFixed(2)}/g</span>
          </div>

          {/* Global Branch Selector Liquid Glass Pill */}
          <div className="relative flex items-center">
            <div className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full liquid-glass-input hover:bg-white/75 text-xs font-medium text-slate-800 transition-colors cursor-pointer">
              <MapPin className="w-3.5 h-3.5 text-[#0f172a]" />
              <select
                value={selectedBranch}
                onChange={e => setSelectedBranch(e.target.value)}
                aria-label="Filter active vault location"
                className="bg-transparent border-none text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer pr-1"
              >
                <option value="All Branches">All Branches (14)</option>
                {branches.map(b => (
                  <option key={b.id} value={b.name}>
                    {b.name} ({b.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notification Bell with Liquid Glass Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowAlertMenu(!showAlertMenu)}
              className="p-2 rounded-full liquid-glass-input text-slate-700 hover:bg-white/80 hover:text-slate-950 transition-all relative cursor-pointer"
              title="System Alerts"
            >
              <Bell className="w-4 h-4" />
              {unreadAlertsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
              )}
            </button>

            {showAlertMenu && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 liquid-glass-modal rounded-2xl p-4 z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between border-b border-slate-200/60 pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-900 font-headline">
                      System Alerts & Tasks
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-300/60 text-rose-700 font-bold">
                      {alerts.length}
                    </span>
                  </div>
                  <button
                    onClick={() => setShowAlertMenu(false)}
                    className="text-slate-400 hover:text-slate-700 text-xs"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2 max-h-72 overflow-y-auto custom-scrollbar pr-1">
                  {alerts.length === 0 ? (
                    <p className="text-xs text-slate-500 text-center py-4">No active system alerts.</p>
                  ) : (
                    alerts.map(alert => (
                      <div
                        key={alert.id}
                        className="p-3 rounded-xl border border-white/80 bg-white/60 hover:bg-white/85 backdrop-blur-md transition-colors relative group shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold uppercase ${
                              alert.priority === 'Critical'
                                ? 'bg-rose-100/90 text-rose-700 border border-rose-200'
                                : alert.priority === 'High Priority'
                                ? 'bg-amber-100/90 text-amber-800 border border-amber-200'
                                : 'bg-blue-100/90 text-blue-800 border border-blue-200'
                            }`}
                          >
                            {alert.priority}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">{alert.timestamp}</span>
                        </div>
                        <h5 className="text-xs font-bold text-slate-800 mt-1">{alert.title}</h5>
                        <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{alert.description}</p>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/60">
                          {isAdmin ? (
                            <Link
                              href="/admin"
                              onClick={() => setShowAlertMenu(false)}
                              className="text-[11px] font-semibold text-[#735c00] hover:underline"
                            >
                              {alert.actionLabel || 'Investigate →'}
                            </Link>
                          ) : (
                            <span className="text-[10px] text-slate-400 font-mono">System Notice</span>
                          )}
                          <button
                            onClick={() => dismissAlert(alert.id)}
                            className="text-[10px] text-slate-400 hover:text-rose-600"
                          >
                            Dismiss
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {isAdmin && (
                  <div className="mt-3 pt-2 border-t border-slate-200/60 text-center">
                    <Link
                      href="/admin"
                      onClick={() => setShowAlertMenu(false)}
                      className="text-xs font-bold text-[#0f172a] hover:text-[#735c00] transition-colors"
                    >
                      View All in Admin Control Center →
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User Profile Liquid Glass Capsule with Logout */}
          {currentUser && (
            <div className="flex items-center gap-2 pl-2.5 border-l border-slate-300/50">
              <div className="w-8 h-8 rounded-full bg-gradient-to-b from-[#1e293b] to-[#0f172a] text-[#fed65b] flex items-center justify-center text-xs font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_10px_rgba(15,23,42,0.2)] ring-2 ring-white/80">
                {currentUser.initials || currentUser.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="hidden xl:block text-left">
                <p className="text-xs font-bold text-slate-900 leading-tight flex items-center gap-1.5">
                  <span>{currentUser.name}</span>
                  {isAdmin ? (
                    <span className="text-[9px] text-[#fed65b] bg-[#0f172a] px-1.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider">
                      Admin
                    </span>
                  ) : (
                    <span className="text-[9px] text-slate-700 bg-white/80 border border-slate-200 px-1.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider">
                      User
                    </span>
                  )}
                </p>
                <p className="text-[10px] text-slate-500 font-mono">Branch: {currentUser.branch}</p>
              </div>
              <button
                onClick={logout}
                title="Sign Out / Lock Vault"
                className="p-1.5 rounded-full text-slate-500 hover:text-red-600 hover:bg-red-50/80 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}
