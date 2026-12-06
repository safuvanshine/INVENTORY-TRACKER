import type { Metadata, Viewport } from 'next';
import { BottomTabBar } from '@/components/layout/BottomTabBar';
import { LiquidPageTransition } from '@/components/layout/LiquidPageTransition';
import './globals.css';
import { InventoryProvider } from '@/context/InventoryContext';
import { AuthProvider } from '@/context/AuthContext';
import { LoginGate } from '@/components/auth/LoginGate';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopHeader } from '@/components/layout/TopHeader';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { AIAssistantModal } from '@/components/ai/AIAssistantModal';

export const metadata: Metadata = {
  title: 'SHINE GOLD & DIAMONDS — Preserving Purity',
  description: 'Enterprise High-Security Gold Bullion & Diamond Vault Inventory Tracking System',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png'
  },
  appleWebApp: {
    capable: true,
    title: 'SHINE',
    statusBarStyle: 'default'
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#e2e8f6'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="text-slate-900 min-h-screen antialiased flex selection:bg-[#fed65b] selection:text-[#0f172a] relative">
        {/* Rich Apple iOS / macOS Silk Aurora Mesh Wallpaper Backdrop */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none apple-silk-wallpaper"
        >
          {/* Luminous Champagne Gold Silk Ribbon (Top-Left) */}
          <div className="absolute -top-[14%] -left-[8%] w-[55vw] h-[55vw] min-w-[360px] min-h-[360px] rounded-full bg-gradient-to-br from-amber-300/70 via-[#fed65b]/60 to-orange-200/40 blur-[75px] animate-aurora-slow" />

          {/* Royal Sapphire & Sky Silk Wave (Top-Right) */}
          <div className="absolute -top-[12%] -right-[8%] w-[52vw] h-[52vw] min-w-[340px] min-h-[340px] rounded-full bg-gradient-to-bl from-sky-400/65 via-indigo-400/50 to-cyan-300/45 blur-[80px] animate-aurora-reverse" />

          {/* Velvet Orchid & Lavender Center Glow */}
          <div className="absolute top-[26%] left-[24%] w-[46vw] h-[46vw] min-w-[300px] min-h-[300px] rounded-full bg-gradient-to-tr from-violet-400/48 via-fuchsia-300/38 to-pink-200/35 blur-[88px] animate-aurora-float" />

          {/* Jewel Emerald & Aqua Mist (Bottom-Left) */}
          <div className="absolute -bottom-[14%] left-[2%] w-[50vw] h-[50vw] min-w-[340px] min-h-[340px] rounded-full bg-gradient-to-tr from-teal-400/55 via-emerald-300/48 to-sky-200/40 blur-[82px] animate-aurora-reverse" />

          {/* Rose-Gold & Warm Amber Silk (Bottom-Right) */}
          <div className="absolute -bottom-[12%] -right-[6%] w-[48vw] h-[48vw] min-w-[320px] min-h-[320px] rounded-full bg-gradient-to-tl from-rose-400/52 via-amber-300/50 to-violet-300/45 blur-[82px] animate-aurora-slow" />

          {/* Subtle Apple Wallpaper Curved Specular Light Contour */}
          <svg
            className="absolute inset-0 w-full h-full opacity-45 mix-blend-overlay"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="silkWave1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#fed65b" stopOpacity="0.45" />
              </linearGradient>
            </defs>
            <path
              d="M-100,260 C320,60 620,480 1080,220 C1280,110 1420,180 1560,120 L1560,960 L-100,960 Z"
              fill="url(#silkWave1)"
            />
          </svg>
        </div>

        <div className="relative z-10 flex-1 flex min-h-screen w-full min-w-0">
          <InventoryProvider>
            <AuthProvider>
              <LoginGate>
                {/* Floating iOS Liquid Glass Sidebar on Desktop */}
                <Sidebar />

                {/* Main Layout Area offset by Floating Sidebar */}
                <div className="flex-1 flex flex-col md:pl-[256px] min-w-0">
                  <TopHeader />
                  <LiquidPageTransition>{children}</LiquidPageTransition>
                </div>

                {/* iPhone iOS Liquid Glass Bottom Tab Pill (mobile only) */}
                <BottomTabBar />

                {/* Built-in SHINE AI Copilot & Assistant */}
                <AIAssistantModal />

                {/* Global Toast Notification System */}
                <ToastContainer />
              </LoginGate>
            </AuthProvider>
          </InventoryProvider>
        </div>
      </body>
    </html>
  );
}
