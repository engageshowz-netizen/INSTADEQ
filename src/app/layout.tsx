import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LocationProvider } from '@/lib/location/locationContext';
import { AuthProvider } from '@/lib/auth/authContext';
import WelcomeOnboardingModal from '@/components/auth/WelcomeOnboardingModal';
import LocationSelectorModal from '@/components/header/LocationSelectorModal';
import SupabaseConfigModal from '@/components/auth/SupabaseConfigModal';

export const metadata: Metadata = {
  title: 'InstaDeq | Event Services & Decorations Marketplace | Nagpur',
  description:
    'Book verified event decorators, birthday balloon setups, wedding mandaps, sound systems, fresh flowers, and catering services across Nagpur, Maharashtra.',
  keywords: [
    'Nagpur event decoration',
    'birthday balloon decor Nagpur',
    'wedding mandap Nagpur',
    'catering services Nagpur',
    'Dharampeth decorators',
    'Nagpur DJ and sound system rentals',
    'Haldi flower decoration Nagpur',
  ],
  authors: [{ name: 'InstaDeq' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#e11d48',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased selection:bg-brand-500 selection:text-white flex flex-col">
        <AuthProvider>
          <LocationProvider>
            {/* Global Modals & Sheets */}
            <WelcomeOnboardingModal />
            <LocationSelectorModal />
            <SupabaseConfigModal />

            {/* Page Content */}
            <div className="flex-1 flex flex-col">
              {children}
            </div>
          </LocationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
