import type { Metadata, Viewport } from 'next';
import { BottomTabBar } from '@/components/layout/BottomTabBar';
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
  themeColor: '#f2f2f7'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#f2f2f7] text-slate-900 min-h-screen antialiased flex selection:bg-[#007aff] selection:text-white">
        <InventoryProvider>
          <AuthProvider>
            <LoginGate>
              {/* Persistent Sidebar on Desktop */}
              <Sidebar />

              {/* Main Layout Area offset by Sidebar */}
              <div className="flex-1 flex flex-col md:ml-[240px] min-w-0">
                <TopHeader />
                <div className="flex-1 flex flex-col">{children}</div>
              </div>

              {/* iPhone-style bottom tab bar (mobile only) */}
              <BottomTabBar />

              {/* Built-in SHINE AI Copilot & Assistant */}
              <AIAssistantModal />

              {/* Global Toast Notification System */}
              <ToastContainer />
            </LoginGate>
          </AuthProvider>
        </InventoryProvider>
      </body>
    </html>
  );
}
