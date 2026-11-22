import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { LocationProvider } from '@/lib/location/locationContext';
import { AuthProvider } from '@/lib/auth/authContext';
import WelcomeOnboardingModal from '@/components/auth/WelcomeOnboardingModal';
import LocationSelectorModal from '@/components/header/LocationSelectorModal';
import SupabaseConfigModal from '@/components/auth/SupabaseConfigModal';
import BottomNav from '@/components/navigation/BottomNav';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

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
    <html lang="en" className={`scroll-smooth ${jakarta.variable}`}>
      <body className={`${jakarta.className} min-h-screen bg-[#FAF9F5] text-stone-900 antialiased selection:bg-brand-600 selection:text-white flex flex-col`}>
        <AuthProvider>
          <LocationProvider>
            {/* Global Modals & Sheets */}
            <WelcomeOnboardingModal />
            <LocationSelectorModal />
            <SupabaseConfigModal />

            {/* Page Content */}
            <div className="flex-1 flex flex-col pb-16 sm:pb-0">
              {children}
            </div>

            {/* Mobile Persistent Bottom Nav */}
            <BottomNav />
          </LocationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
