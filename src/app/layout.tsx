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
  themeColor: '#f5f7fb'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#f5f7fb] text-slate-900 min-h-screen antialiased flex selection:bg-[#fed65b] selection:text-[#0f172a] relative">
        {/* Soft iOS Multi-Color Pastel Blur Aurora Backdrop (works on both iPhone & Desktop) */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
        >
          <div className="absolute -top-[10%] -left-[6%] w-[48vw] h-[48vw] min-w-[320px] min-h-[320px] rounded-full bg-[#fed65b]/32 blur-[95px] animate-aurora-slow" />
          <div className="absolute -top-[8%] -right-[6%] w-[45vw] h-[45vw] min-w-[300px] min-h-[300px] rounded-full bg-sky-300/34 blur-[100px] animate-aurora-reverse" />
          <div className="absolute top-[32%] left-[28%] w-[38vw] h-[38vw] min-w-[260px] min-h-[260px] rounded-full bg-rose-300/22 blur-[110px] animate-aurora-float" />
          <div className="absolute -bottom-[10%] left-[6%] w-[44vw] h-[44vw] min-w-[300px] min-h-[300px] rounded-full bg-emerald-300/26 blur-[105px] animate-aurora-reverse" />
          <div className="absolute -bottom-[6%] -right-[4%] w-[42vw] h-[42vw] min-w-[280px] min-h-[280px] rounded-full bg-violet-300/28 blur-[105px] animate-aurora-slow" />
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
