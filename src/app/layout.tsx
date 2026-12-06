import type { Metadata, Viewport } from 'next';
import { BottomTabBar } from '@/components/layout/BottomTabBar';
import { LiquidPageTransition } from '@/components/layout/LiquidPageTransition';
import { LiveTicker } from '@/components/layout/LiveTicker';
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
  themeColor: '#f6f8ff'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#f6f8ff] text-slate-900 h-[100dvh] overflow-hidden antialiased flex selection:bg-[#fed65b] selection:text-[#0f172a] relative">
        {/* User's Uploaded Image with Smooth Apple iOS-Level Gaussian Blur */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-[#f6f8ff]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.16] blur-[42px] saturate-[1.2] brightness-[1.01] will-change-transform animate-ios-wallpaper"
            style={{ backgroundImage: "url('/ios-bg.jpg')" }}
          />
          {/* Ultra-smooth iOS silk optical diffuser to eliminate any image grain */}
          <div className="absolute inset-0 bg-white/8 backdrop-blur-[14px]" />
        </div>

        <div className="relative z-10 flex-1 flex h-[100dvh] w-full min-w-0 overflow-hidden">
          <InventoryProvider>
            <AuthProvider>
              <LoginGate>
                {/* Floating iOS Liquid Glass Sidebar on Desktop */}
                <Sidebar />

                {/* Main Column: Frozen Top Block (Header + LiveTicker) + Separate Scrollable Workspace Below */}
                <div className="flex-1 flex flex-col md:pl-[256px] min-w-0 h-full overflow-hidden">
                  {/* FROZEN TOP PANE (Excel Freeze-Row Style — Never Scrolls Away, Content Never Goes Behind It) */}
                  <div className="shrink-0 relative z-40">
                    <TopHeader />
                    <LiveTicker pinned />
                  </div>

                  {/* SEPARATE SCROLLABLE WORKSPACE PANE */}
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
