'use client';

import React, { useState } from 'react';
import {
  Search,
  Bell,
  MapPin,
  Sparkles,
  X,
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
    goldSpotPrice
  } = useInventory();
  const { currentUser, logout, isAdmin } = useAuth();

  const [showAlertMenu, setShowAlertMenu] = useState(false);

  const unreadAlertsCount = alerts.filter(a => !a.read).length;

  return (
    <div className="relative z-40 px-2.5 sm:px-3 md:px-5 pt-[calc(env(safe-area-inset-top,0px)+0.5rem)] md:pt-[calc(env(safe-area-inset-top,0px)+0.75rem)]">
      <header className="min-h-12 md:min-h-14 w-full rounded-[20px] md:rounded-[24px] ios-liquid-glass flex items-center justify-between gap-1.5 sm:gap-2.5 px-2.5 sm:px-4 md:px-5 py-1.5 md:py-2">
        {/* Mobile Brand Logo (Compact & Crystal Clear on 360px-430px screens) */}
        <div className="flex items-center md:hidden shrink-0">
          <Link href="/gold" className="flex items-center gap-1.5 shrink-0">
            <div className="relative w-9 h-9 shrink-0">
              <Image
                src="/shine-brand-logo.png"
                alt="Shine Gold & Diamonds"
                fill
                priority
                sizes="36px"
                className="object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[13px] font-extrabold tracking-[0.12em] text-[#7d1128] font-headline">
                SHINE
              </span>
              <span className="text-[7px] font-bold tracking-[0.08em] text-[#9c7822] uppercase mt-0.5 hidden min-[370px]:block">
                Gold &amp; Diamonds
              </span>
            </div>
          </Link>
        </div>

        {/* Global Search Bar (Desktop) */}
        <div className="hidden md:flex flex-1 items-center max-w-md">
          <div className="relative w-full group">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0f172a] transition-colors" />
            <input
              type="text"
              value={globalSearch}
              onChange={e => setGlobalSearch(e.target.value)}
              placeholder="Search Tag No, Certificate, Brand, Vault..."
              className="w-full pl-10 pr-8 py-2 rounded-full ios-liquid-pill text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all"
            />
            {globalSearch && (
              <button
                onClick={() => setGlobalSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right Controls (Zero overflow on mobile!) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3.5 ml-auto min-w-0">
          {/* Ask RUBY AI Assistant Quick Trigger */}
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('open-ai-assistant'));
              }
            }}
            className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full bg-[#0f172a] hover:bg-slate-800 text-[#fed65b] border border-rose-500/40 hover:border-rose-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_12px_rgba(15,23,42,0.18)] text-[11px] sm:text-xs font-bold font-headline transition-all shrink-0 cursor-pointer"
          >
            <Gem className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span className="text-white">
              <span className="hidden sm:inline">Ask </span>
              <span className="text-rose-400">RUBY</span>
            </span>
          </button>

          {/* Spot Gold Badge (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#fed65b]/25 backdrop-blur-md border border-[#fed65b]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] text-[#735c00] text-xs font-mono font-medium shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Spot AU:</span>
            <span className="font-bold font-mono">${goldSpotPrice.toFixed(2)}/g</span>
          </div>

          {/* Global Branch Selector Dropdown (Compact on Mobile, Full on Desktop) */}
          <div className="relative flex items-center shrink-0">
            <div className="flex items-center gap-1 pl-2 sm:pl-3 pr-1 sm:pr-2 py-1.5 rounded-full ios-liquid-pill hover:bg-white text-xs font-medium text-slate-800 transition-colors cursor-pointer">
              <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-600 shrink-0" />
              <select
                value={selectedBranch}
                onChange={e => setSelectedBranch(e.target.value)}
                aria-label="Filter active vault location"
                className="bg-transparent border-none text-[11px] sm:text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer max-w-[68px] sm:max-w-[140px] md:max-w-none truncate"
              >
                <option value="All Branches">All (14)</option>
                {branches.map(b => (
                  <option key={b.id} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notification Bell with Mobile-Safe Full-Width Sheet & Desktop Popover */}
          <div className="relative shrink-0">
            <button
              onClick={() => setShowAlertMenu(!showAlertMenu)}
              className="p-1.5 sm:p-2 rounded-full ios-liquid-pill text-slate-600 hover:bg-white hover:text-slate-900 transition-colors relative cursor-pointer"
              title="System Alerts"
            >
              <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              {unreadAlertsCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
              )}
            </button>

            {showAlertMenu && (
              <div className="fixed inset-x-3 top-[68px] sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-3 sm:w-96 ios-liquid-modal rounded-3xl p-4 z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between border-b border-slate-200/60 pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-900 font-headline">
                      System Alerts &amp; Tasks
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold">
                      {alerts.length}
                    </span>
                  </div>
                  <button
                    onClick={() => setShowAlertMenu(false)}
                    className="text-slate-400 hover:text-slate-600 text-xs p-1"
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
                        className="p-3 rounded-2xl border border-white/85 bg-white/70 hover:bg-white/90 transition-colors relative group shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold uppercase ${
                              alert.priority === 'Critical'
                                ? 'bg-rose-100 text-rose-700 border border-rose-200'
                                : alert.priority === 'High Priority'
                                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                : 'bg-blue-100 text-blue-800 border border-blue-200'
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

          {/* User Profile pill with Logout */}
          {currentUser && (
            <div className="flex items-center gap-1 sm:gap-2 pl-1.5 sm:pl-3 border-l border-slate-200/70 shrink-0">
              <div
                title={`${currentUser.name} (${currentUser.branch})`}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0f172a] text-[#fed65b] flex items-center justify-center text-[10px] sm:text-xs font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_8px_rgba(15,23,42,0.18)] ring-2 ring-white"
              >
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
                    <span className="text-[9px] text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider">
                      User
                    </span>
                  )}
                </p>
                <p className="text-[10px] text-slate-500 font-mono">Branch: {currentUser.branch}</p>
              </div>
              <button
                onClick={logout}
                title="Sign Out / Lock Vault"
                className="p-1.5 rounded-full text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}
