'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Shield, Lock, User, Eye, EyeOff, KeyRound, AlertCircle, Sparkles } from 'lucide-react';

interface LoginGateProps {
  children: React.ReactNode;
}

export function LoginGate({ children }: LoginGateProps) {
  const { isAuthenticated, login, isLoading } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openingHold, setOpeningHold] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOpeningHold(false);
    }, 620);
    return () => window.clearTimeout(timer);
  }, []);

  if (isLoading || (openingHold && !isAuthenticated)) {
    return (
      <div className="fixed inset-0 bg-[#080d1a] flex flex-col items-center justify-center z-[9999] text-white overflow-hidden px-4">
        {/* Ambient golden & sapphire liquid light orbs */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-[#fed65b]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 right-16 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Skeuomorphic Liquid Glass Opening Frame */}
        <div className="w-full max-w-lg rounded-3xl liquid-glass-dark p-6 sm:p-8 flex flex-col items-center text-center animate-skeleton-pop relative overflow-hidden">
          <div className="absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#fed65b]/80 to-transparent" />

          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#fed65b]/25 to-white/5 border border-[#fed65b]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_28px_rgba(212,175,55,0.22)] flex items-center justify-center mb-4">
            <Shield className="w-8 h-8 text-[#fed65b] animate-pulse" />
          </div>

          <h2 className="text-lg sm:text-xl font-extrabold tracking-wider font-headline text-white">
            SHINE GOLD & DIAMONDS
          </h2>
          <p className="text-[11px] font-mono tracking-[0.22em] text-[#fed65b] uppercase mt-1 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3" />
            <span>Opening Liquid Vault Interface...</span>
          </p>

          {/* Mini Skeuomorphic Glass Skeleton Cards Preview */}
          <div className="grid grid-cols-3 gap-2.5 w-full mt-6">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                style={{ animationDelay: `${i * 80}ms` }}
                className="h-16 rounded-2xl bg-white/8 border border-white/15 backdrop-blur-xl p-3 flex flex-col justify-between relative overflow-hidden animate-skeleton-pop"
              >
                <div className="h-2 w-12 rounded-full bg-white/25" />
                <div className="h-3.5 w-16 rounded-md bg-[#fed65b]/35" />
              </div>
            ))}
          </div>

          {/* Shimmer Progress Pill */}
          <div className="w-48 h-1.5 rounded-full bg-white/10 overflow-hidden mt-6 p-[1px]">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#d4af37] via-[#fed65b] to-white animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <>{children}</>;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const result = await login(username, password);
      if (!result.success) {
        setError(result.error || 'Authentication failed. Please check credentials.');
      }
    } catch {
      setError('Connection error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-[#070b14] flex flex-col items-center justify-center p-4 sm:p-6 overflow-y-auto selection:bg-[#fed65b] selection:text-[#0b1120]">
      {/* Multi-Orb Liquid Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-[#fed65b]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-12 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-16 right-16 w-64 h-64 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md mx-auto animate-skeleton-pop">
        {/* Brand Header */}
        <div className="text-center mb-7">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-2xl border border-[#fed65b]/45 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.35),0_16px_36px_rgba(212,175,55,0.18)] mb-4">
            <Shield className="w-8 h-8 text-[#fed65b]" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-wider font-headline">
            SHINE GOLD & DIAMONDS
          </h1>
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#fed65b] mt-1 font-semibold">
            Vault Security Access Gate
          </p>
          <p className="text-xs text-slate-400 mt-2 max-w-xs mx-auto">
            Authorized personnel only. Enter your credentials to unlock inventory ledger.
          </p>
        </div>

        {/* Refractive Dark Liquid Glass Card */}
        <div className="liquid-glass-dark rounded-3xl p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none" />

          {error && (
            <div className="mb-5 p-3.5 rounded-2xl bg-rose-950/60 backdrop-blur-md border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2.5 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 font-bold mb-1.5">
                Username / Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="e.g. safuwan"
                  className="w-full pl-10 pr-4 py-3 bg-white/7 border border-white/15 shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.35)] rounded-xl text-white text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#fed65b] focus:border-transparent focus:bg-white/10 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 font-bold mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter vault password"
                  className="w-full pl-10 pr-11 py-3 bg-white/7 border border-white/15 shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.35)] rounded-xl text-white text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#fed65b] focus:border-transparent focus:bg-white/10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 py-3.5 px-4 rounded-xl bg-gradient-to-b from-[#ffe27a] via-[#fed65b] to-[#d4af37] text-[#0f172a] font-extrabold text-sm tracking-wide shadow-[inset_0_1.5px_0_rgba(255,255,255,0.75),0_10px_24px_rgba(212,175,55,0.28)] hover:brightness-105 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#0f172a] border-t-transparent rounded-full animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>Unlock & Open Vault</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Security Footer Pill */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/6 backdrop-blur-xl border border-white/12 text-[10px] font-mono text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
            <Shield className="w-3 h-3 text-[#fed65b]" />
            <span>End-to-End Encrypted • Real-time Multi-Device Sync</span>
          </div>
        </div>
      </div>
    </div>
  );
}
