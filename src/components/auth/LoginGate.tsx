'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { Eye, EyeOff, AlertCircle, ShieldCheck, Gem } from 'lucide-react';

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

  // Preload login artwork & brand logo into browser cache while logged in
  // so logging out renders the login screen image instantaneously with zero flicker.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const preloadUrls = ['/login-hero.jpg', '/shine-brand-logo.png'];
    preloadUrls.forEach(src => {
      const img = new window.Image();
      img.decoding = 'async';
      img.src = src;
    });
  }, []);

  // Clear any previous error or password state when returning to login screen
  useEffect(() => {
    if (!isAuthenticated) {
      setPassword('');
      setError(null);
      setIsSubmitting(false);
    }
  }, [isAuthenticated]);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#f4f5f7] flex flex-col items-center justify-center z-[9999]">
        <div className="w-11 h-11 border-3 border-slate-300 border-t-[#1c1f22] rounded-full animate-spin mb-3" />
        <p className="text-[11px] font-mono tracking-widest text-slate-600 uppercase">
          Opening Vault...
        </p>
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
    <div className="fixed inset-0 z-[9999] overflow-y-auto selection:bg-[#fed65b] selection:text-[#0f172a]">
      {/* =====================================================================
          1. DESKTOP / PC LAYOUT (md and up) — Wide White Card + 3D Paper-Cut Wave + Gold Cube Photo
         ===================================================================== */}
      <div className="hidden md:flex min-h-screen w-full items-center justify-center p-6 lg:p-10 bg-[#eceff3] relative overflow-hidden">
        {/* Soft Out-of-Focus Studio Bokeh Accents Around Card Edges (matching reference backdrop) */}
        <div
          aria-hidden="true"
          className="absolute -top-20 -right-16 w-[420px] h-[420px] rounded-full opacity-25 blur-[55px] pointer-events-none bg-cover bg-center"
          style={{ backgroundImage: "url('/login-hero.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-16 w-[380px] h-[380px] rounded-full opacity-20 blur-[60px] pointer-events-none bg-cover bg-center"
          style={{ backgroundImage: "url('/login-hero.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full bg-amber-300/15 blur-[95px] pointer-events-none"
        />

        {/* Main PC Rounded White Card */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[1020px] h-[630px] bg-white rounded-[38px] shadow-[0_32px_90px_rgba(15,23,42,0.18),0_6px_24px_rgba(15,23,42,0.08)] overflow-hidden flex"
        >
          {/* Right Side Hero Photograph (LOGIN PAGE IMAGE.jpg — Glowing 999.9 Gold Cube) */}
          <div
            className="absolute inset-y-0 right-0 w-[62%] bg-[#040507] bg-cover bg-[position:56%_48%] bg-no-repeat overflow-hidden"
            style={{ backgroundImage: "url('/login-hero.jpg')" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/login-hero.jpg"
              alt="Shine Fine Gold Vault Specimen"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="w-full h-full object-cover object-[56%_48%] scale-[1.03] block"
            />
            {/* Subtle vignette so paper-cut edges cast rich depth onto the black & gold photo */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/15 pointer-events-none" />
          </div>

          {/* 3D Multi-Layer Paper-Cut Organic Wave Overlay (SVG with realistic cast shadows) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1020 630"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
          >
            <defs>
              <filter id="pcWaveShadow1" x="-15%" y="-15%" width="140%" height="140%">
                <feDropShadow dx="10" dy="4" stdDeviation="10" floodColor="#000000" floodOpacity="0.38" />
              </filter>
              <filter id="pcWaveShadow2" x="-15%" y="-15%" width="140%" height="140%">
                <feDropShadow dx="8" dy="3" stdDeviation="8" floodColor="#000000" floodOpacity="0.24" />
              </filter>
              <filter id="pcWaveShadow3" x="-15%" y="-15%" width="140%" height="140%">
                <feDropShadow dx="6" dy="2" stdDeviation="7" floodColor="#000000" floodOpacity="0.16" />
              </filter>
              <linearGradient id="pcLayerDark" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6c737a" />
                <stop offset="50%" stopColor="#4b5258" />
                <stop offset="100%" stopColor="#373c41" />
              </linearGradient>
              <linearGradient id="pcLayerMid" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#dcdfe4" />
                <stop offset="50%" stopColor="#c5cad0" />
                <stop offset="100%" stopColor="#aeb4bc" />
              </linearGradient>
            </defs>

            {/* Step 3 (Deepest Dark Grey Paper Layer) */}
            <path
              filter="url(#pcWaveShadow1)"
              fill="url(#pcLayerDark)"
              d="M 0,0 L 566,0 C 590,72 562,140 500,178 C 432,218 434,268 492,306 C 546,342 536,404 468,434 C 414,458 430,522 382,566 C 352,592 325,604 295,630 L 0,630 Z"
            />

            {/* Step 2 (Middle Silver-Grey Paper Layer) */}
            <path
              filter="url(#pcWaveShadow2)"
              fill="url(#pcLayerMid)"
              d="M 0,0 L 538,0 C 562,68 534,134 472,172 C 406,212 408,264 466,302 C 520,338 510,398 444,428 C 392,452 408,518 360,562 C 332,588 304,602 274,630 L 0,630 Z"
            />

            {/* Step 1 (Top Pure White Surface Layer) */}
            <path
              filter="url(#pcWaveShadow3)"
              fill="#ffffff"
              d="M 0,0 L 508,0 C 534,64 506,128 444,166 C 380,206 382,260 440,298 C 494,334 484,392 420,422 C 370,446 386,514 338,558 C 310,584 282,600 250,630 L 0,630 Z"
            />

            {/* Bottom-Right Sculpted Paper-Cut Corner Wave (matching reference card bottom-right) */}
            <path
              filter="url(#pcWaveShadow1)"
              fill="url(#pcLayerMid)"
              d="M 1020,458 C 948,452 886,474 846,516 C 812,552 802,594 776,630 L 1020,630 Z"
            />
            <path
              filter="url(#pcWaveShadow2)"
              fill="#ffffff"
              d="M 1020,484 C 958,480 904,498 868,536 C 836,568 826,602 804,630 L 1020,630 Z"
            />
          </svg>

          {/* Left Column — Clean Pill Login Form */}
          <div className="relative z-20 w-[46%] h-full flex flex-col justify-center px-12 lg:px-16">
            <div className="w-full max-w-[305px] mx-auto">
              {/* Brand Logo */}
              <div className="flex justify-center mb-3">
                <div className="relative w-40 h-28 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/shine-brand-logo.png"
                    alt="Shine Gold & Diamonds"
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    className="w-full h-full object-contain block"
                  />
                </div>
              </div>

              <h1 className="text-[24px] font-semibold text-[#181a1c] text-center tracking-tight mb-5 font-headline">
                Log in
              </h1>

              {error && (
                <div className="mb-4 px-4 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11.5px] font-medium text-slate-600 pl-4 mb-1.5">
                    Login or username
                  </label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    autoComplete="username"
                    className="w-full h-11 px-5 rounded-full border border-slate-400/90 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#181a1c] focus:ring-2 focus:ring-[#d4af37]/25 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11.5px] font-medium text-slate-600 pl-4 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      autoComplete="current-password"
                      className="w-full h-11 pl-5 pr-11 rounded-full border border-slate-400/90 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#181a1c] focus:ring-2 focus:ring-[#d4af37]/25 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 mt-2 rounded-full bg-[#242928] hover:bg-[#121514] text-white font-medium text-sm tracking-wide shadow-[0_8px_20px_rgba(0,0,0,0.18)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.26)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <span>Log in</span>
                  )}
                </button>
              </form>

              {/* Clean Divider & Vault Clearance Badges */}
              <div className="mt-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-300" />
                <span className="text-[11px] text-slate-500 font-medium">vault security</span>
                <div className="h-px flex-1 bg-slate-300" />
              </div>

              <div className="mt-4 flex items-center justify-center gap-3">
                <div
                  title="999.9 Fine Gold Bullion Ledger"
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white shadow-xs flex items-center justify-center text-[#b88917]"
                >
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div
                  title="Certified Diamond Vault Sync"
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white shadow-xs flex items-center justify-center text-slate-700"
                >
                  <Gem className="w-4 h-4" />
                </div>
              </div>

              <p className="mt-4 text-center text-[11px] text-slate-400 font-medium">
                Authorized SHINE Branch & Admin Access
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* =====================================================================
          2. MOBILE PHONE LAYOUT (< md) — Paper-Cut Wave + Gold Cube Backdrop + Floating Frosted Glass Card
         ===================================================================== */}
      <div className="flex md:hidden min-h-[100dvh] w-full items-center justify-center px-5 py-8 bg-white relative overflow-hidden">
        {/* Top-Right Gold Cube Hero Photograph */}
        <div
          className="absolute top-0 right-0 w-[88%] h-[78%] bg-[#040507] bg-cover bg-[position:54%_42%] bg-no-repeat overflow-hidden"
          style={{ backgroundImage: "url('/login-hero.jpg')" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/login-hero.jpg"
            alt="Shine Fine Gold Vault Specimen"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="w-full h-full object-cover object-[54%_42%] block"
          />
        </div>

        {/* Mobile 3D Multi-Layer Paper-Cut Wave Backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 390 844"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        >
          <defs>
            <filter id="mobWaveShadow1" x="-20%" y="-20%" width="150%" height="150%">
              <feDropShadow dx="8" dy="5" stdDeviation="9" floodColor="#000000" floodOpacity="0.42" />
            </filter>
            <filter id="mobWaveShadow2" x="-20%" y="-20%" width="150%" height="150%">
              <feDropShadow dx="6" dy="4" stdDeviation="7" floodColor="#000000" floodOpacity="0.25" />
            </filter>
          </defs>

          {/* Deep Dark Grey Paper Step */}
          <path
            filter="url(#mobWaveShadow1)"
            fill="#4b5258"
            d="M 0,0 L 242,0 C 258,82 224,162 172,216 C 122,268 134,344 176,404 C 216,460 190,548 122,606 C 74,648 48,672 0,686 L 0,844 L 390,844 L 390,548 C 324,552 272,588 232,648 C 194,706 116,742 0,722 Z"
          />

          {/* Middle Silver Paper Step */}
          <path
            filter="url(#mobWaveShadow2)"
            fill="#cfd4da"
            d="M 0,0 L 214,0 C 230,78 196,154 146,208 C 96,260 108,338 150,398 C 190,454 166,542 100,600 C 56,638 30,660 0,672 L 0,844 L 390,844 L 390,572 C 330,576 280,610 242,668 C 204,724 120,758 0,740 Z"
          />

          {/* Top Crisp White Paper Layer */}
          <path
            filter="url(#mobWaveShadow2)"
            fill="#ffffff"
            d="M 0,0 L 186,0 C 202,74 170,148 120,200 C 72,252 84,332 126,392 C 166,448 142,534 78,592 C 40,626 18,646 0,656 L 0,844 L 390,844 L 390,596 C 336,600 288,632 252,688 C 214,744 124,774 0,758 Z"
          />
        </svg>

        {/* Centered Floating Translucent Frosted Glass Mobile Card (matching right side of LOGIN PAGE STYLE.jpg) */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 w-full max-w-[330px] rounded-[34px] px-6 py-7 bg-gradient-to-br from-white/80 via-slate-200/72 to-white/82 backdrop-blur-xl border border-white/85 shadow-[0_24px_54px_rgba(0,0,0,0.32),inset_0_1.5px_0_rgba(255,255,255,0.95)]"
        >
          {/* Brand Logo */}
          <div className="flex justify-center mb-2">
            <div className="relative w-32 h-24 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/shine-brand-logo.png"
                alt="Shine Gold & Diamonds"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="w-full h-full object-contain block"
              />
            </div>
          </div>

          <h2 className="text-[21px] font-semibold text-[#181a1c] text-center tracking-tight mb-4 font-headline">
            Log in
          </h2>

          {error && (
            <div className="mb-4 px-3.5 py-2.5 rounded-2xl bg-red-50/90 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-[11px] font-medium text-slate-700 pl-3.5 mb-1">
                Login or username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={e => setUsername(e.target.value)}
                autoComplete="username"
                className="w-full h-10 px-4 rounded-full border border-slate-500/75 bg-white/50 backdrop-blur-md text-slate-900 text-sm focus:outline-none focus:bg-white/85 focus:border-[#181a1c] transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-700 pl-3.5 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete="current-password"
                  className="w-full h-10 pl-4 pr-10 rounded-full border border-slate-500/75 bg-white/50 backdrop-blur-md text-slate-900 text-sm focus:outline-none focus:bg-white/85 focus:border-[#181a1c] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-600 hover:text-slate-900 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-10 mt-1.5 rounded-full bg-[#242928] hover:bg-[#121514] text-white font-medium text-sm shadow-[0_6px_16px_rgba(0,0,0,0.22)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Log in</span>
              )}
            </button>
          </form>

          {/* Divider & Vault Icons */}
          <div className="mt-5 flex items-center gap-2.5">
            <div className="h-px flex-1 bg-slate-500/40" />
            <span className="text-[10px] text-slate-600 font-medium">vault security</span>
            <div className="h-px flex-1 bg-slate-500/40" />
          </div>

          <div className="mt-3 flex items-center justify-center gap-2.5">
            <div className="w-8 h-8 rounded-xl border border-white/80 bg-white/75 shadow-xs flex items-center justify-center text-[#b88917]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="w-8 h-8 rounded-xl border border-white/80 bg-white/75 shadow-xs flex items-center justify-center text-slate-700">
              <Gem className="w-4 h-4" />
            </div>
          </div>

          <p className="mt-3 text-center text-[10.5px] text-slate-600 font-medium">
            Authorized SHINE Branch & Admin Access
          </p>
        </motion.div>
      </div>
    </div>
  );
}
